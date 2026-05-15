import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import type { NextAuthConfig } from "next-auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/**
 * Proactively refresh 30 seconds before the access token actually expires
 * so clock drift / slow requests don't cause a stale token to be sent.
 */
const REFRESH_BUFFER_MS = 30 * 1000;

/**
 * Decode the `exp` claim from a JWT access token WITHOUT a library.
 *
 * A JWT is three base64url-encoded segments separated by dots:
 *   header.payload.signature
 *
 * The payload segment contains a JSON object with an `exp` field that is
 * a Unix timestamp **in seconds** (not milliseconds).  We decode only that
 * segment, parse the JSON, and convert to milliseconds so it can be compared
 * with Date.now().
 *
 * Falls back to 5 minutes from now if the token is malformed or missing exp.
 */
function decodeJwtExpiry(accessToken: string): number {
  try {
    const payloadSegment = accessToken.split(".")[1];
    if (!payloadSegment) throw new Error("missing payload segment");

    // base64url → base64 → binary string → JSON
    const json = Buffer.from(
      payloadSegment.replace(/-/g, "+").replace(/_/g, "/"),
      "base64"
    ).toString("utf8");

    const { exp } = JSON.parse(json) as { exp?: number };
    if (!exp) throw new Error("no exp claim");

    return exp * 1000; // convert seconds → milliseconds
  } catch {
    // Graceful fallback: treat as expiring in 5 minutes
    console.warn("[auth] could not decode exp from access token; using 5-min fallback");
    return Date.now() + 5 * 60 * 1000;
  }
}

// ─── Internal type for the augmented JWT ─────────────────────────────────────
type AugmentedJWT = {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: number;
  error?: "RefreshTokenExpired";
};

/**
 * Call the backend's token-refresh endpoint.
 * Adjust the URL / response field names to match your API.
 *
 * Django SimpleJWT returns: { access, refresh, access_token_expiration? }
 */
async function refreshAccessToken(
  refreshToken: string
): Promise<Pick<AugmentedJWT, "accessToken" | "refreshToken" | "accessTokenExpiresAt">> {
  const res = await fetch(`${API_BASE_URL}/api/v1/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!res.ok) {
    throw new Error(`Token refresh failed (${res.status})`);
  }

  const data = await res.json();
  
  // Backend often wraps responses in a { payload: { ... } } object
  const root = data.payload ?? data;
  const newAccessToken: string = root.access ?? root.accessToken;

  return {
    accessToken: newAccessToken,
    // Some backends rotate the refresh token on each refresh
    refreshToken: root.refresh ?? root.refreshToken ?? refreshToken,
    // Read expiry from the JWT payload — no backend field required
    accessTokenExpiresAt: root.access_token_expiration
      ? new Date(root.access_token_expiration).getTime()
      : decodeJwtExpiry(newAccessToken),
  };
}

// ─── NextAuth config ──────────────────────────────────────────────────────────
export const authConfig: NextAuthConfig = {
  /**
   * Point NextAuth at our own /login page instead of the built-in one.
   */
  pages: {
    signIn: "/login",
  },

  callbacks: {
    /**
     * `authorized` — evaluated by the middleware before a route is rendered.
     * Minimal here; full route protection lives in middleware.ts.
     */
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) return isLoggedIn;
      return true;
    },

    /**
     * `jwt` — runs on every session read/write.
     *
     * Flow:
     *  1. Right after sign-in  → `user` is present → seed all fields.
     *  2. Subsequent requests  → check expiry:
     *       still valid  → return token as-is.
     *       expired      → call refresh endpoint.
     *       refresh fails → set error flag → SessionWatcher signs user out.
     */
    async jwt({ token, user }) {
      // ── 1. Initial sign-in ────────────────────────────────────────────────
      if (user) {
        const u = user as typeof user & AugmentedJWT;
        return {
          ...token,
          id: u.id as string,
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email ?? "",
          accessToken: u.accessToken,
          refreshToken: u.refreshToken,
          accessTokenExpiresAt: u.accessTokenExpiresAt,
        } satisfies typeof token & AugmentedJWT;
      }

      const t = token as typeof token & AugmentedJWT;

      // ── 2a. Access token still valid ──────────────────────────────────────
      if (Date.now() < t.accessTokenExpiresAt - REFRESH_BUFFER_MS) {
        return t;
      }

      // ── 2b. Access token expired — try to refresh ─────────────────────────
      try {
        const refreshed = await refreshAccessToken(t.refreshToken);
        return {
          ...t,
          accessToken: refreshed.accessToken,
          refreshToken: refreshed.refreshToken,
          accessTokenExpiresAt: refreshed.accessTokenExpiresAt,
          error: undefined,
        };
      } catch {
        // Refresh also failed — signal the client to sign out
        return { ...t, error: "RefreshTokenExpired" as const };
      }
    },

    /**
     * `session` — shapes what useSession() / auth() returns to the app.
     * The refreshToken is intentionally NOT exposed here — it stays server-side.
     */
    async session({ session, token }) {
      const t = token as typeof token & AugmentedJWT;

      session.user.id = t.id ?? "";
      session.user.firstName = t.firstName;
      session.user.lastName = t.lastName;
      session.user.email = t.email;
      session.user.accessToken = t.accessToken;

      // Surface the error so SessionWatcher can force a sign-out
      if (t.error) {
        session.error = t.error;
      }

      return session;
    },
  },

  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const { email, password, preAuthData } = credentials as {
          email: string;
          password: string;
          preAuthData?: string;
        };

        // 1. If we already have the tokens (e.g. from a successful registration), 
        // skip the fetch and return the user object immediately.
        if (preAuthData) {
          try {
            const data = JSON.parse(preAuthData);
            const userPayload = data.payload?.user ?? data.user ?? data;
            const accessToken = data.payload?.access ?? data.access ?? data.accessToken ?? "";
            const refreshToken = data.payload?.refresh ?? data.refresh ?? data.refreshToken ?? "";

            return {
              id: String(userPayload.id ?? ""),
              email: userPayload.email ?? "",
              firstName: userPayload.first_name ?? userPayload.firstName ?? "",
              lastName: userPayload.last_name ?? userPayload.lastName ?? "",
              accessToken,
              refreshToken,
              accessTokenExpiresAt: decodeJwtExpiry(accessToken),
            };
          } catch (e) {
            console.error("[auth] Failed to parse preAuthData:", e);
            return null;
          }
        }

        // 2. Normal login flow
        if (!email || !password) return null;

        try {
          const res = await fetch(`${API_BASE_URL}/api/v1/auth/login/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });

          if (!res.ok) {
            const body = await res.json().catch(() => null);
            throw new Error(
              body?.message ?? body?.detail ?? `Login failed (${res.status})`
            );
          }

          const data = await res.json();
          // Backend response shape: { payload: { access, refresh, user: { id, email, first_name, last_name } } }
          const userPayload = data.payload?.user ?? data.user ?? data;
          const accessToken = data.payload?.access ?? data.access ?? data.accessToken ?? "";
          const refreshToken = data.payload?.refresh ?? data.refresh ?? data.refreshToken ?? "";

          return {
            id: String(userPayload.id ?? ""),
            email: userPayload.email ?? email,
            firstName: userPayload.first_name ?? userPayload.firstName ?? "",
            lastName: userPayload.last_name ?? userPayload.lastName ?? "",
            accessToken,
            refreshToken,
            accessTokenExpiresAt: data.access_token_expiration
              ? new Date(data.access_token_expiration).getTime()
              : decodeJwtExpiry(accessToken),
          };
        } catch (err: any) {
          throw new Error(err?.message ?? "Authentication failed");
        }
      },
    }),
  ],
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
