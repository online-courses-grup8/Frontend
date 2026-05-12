"use client";

import { SessionProvider, useSession, signOut } from "next-auth/react";
import type { Session } from "next-auth";
import { useEffect } from "react";

/**
 * Listens for the RefreshTokenExpired error set by the jwt() callback
 * and automatically signs the user out, sending them to /login.
 * Must live inside <SessionProvider> to access useSession().
 */
function SessionWatcher() {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === "RefreshTokenExpired") {
      signOut({ redirectTo: "/login" });
    }
  }, [session?.error]);

  return null;
}

/**
 * Thin client-side wrapper around NextAuth's SessionProvider.
 * Placing it here keeps layout.tsx a Server Component so it can
 * use `await auth()` without triggering a client boundary.
 */
export default function AuthProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <SessionWatcher />
      {children}
    </SessionProvider>
  );
}
