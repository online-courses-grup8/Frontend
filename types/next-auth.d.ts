import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      image?: string | null;
      /** Short-lived access token — attach to every backend API request */
      accessToken: string;
    };
    /** Set when the refresh token has expired — UI should redirect to /login */
    error?: "RefreshTokenExpired";
  }

  /** Returned from `authorize()`, passed into the `jwt()` callback as `user`. */
  interface User {
    firstName: string;
    lastName: string;
    accessToken: string;
    refreshToken: string;
    /** Unix timestamp (ms) when the access token expires */
    accessTokenExpiresAt: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    /** Short-lived token for backend API calls */
    accessToken: string;
    /** Long-lived token used to silently obtain a new access token */
    refreshToken: string;
    /** Unix timestamp (ms) when the access token expires */
    accessTokenExpiresAt: number;
    error?: "RefreshTokenExpired";
  }
}
