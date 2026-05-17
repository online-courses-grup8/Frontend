import { auth } from "@/auth";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Routes that require the user to be authenticated.
 * Unauthenticated visitors are redirected to /login.
 */
const PROTECTED_ROUTES = [
  "/dashboard",
  "/profile",
  "/my-courses",
  "/checkout",
  "/my-tickets",
  "/my-home",
];

/**
 * Routes that authenticated users should NOT see
 * (e.g. login/register).  They are redirected to /.
 */
const AUTH_ROUTES = ["/login", "/register"];

export default auth(function middleware(req: NextRequest & { auth: any }) {
  const { nextUrl, auth: session } = req as any;
  const isLoggedIn = !!session?.user;
  const pathname = nextUrl.pathname;

  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthRoute = AUTH_ROUTES.some((r) => pathname.startsWith(r));

  // Redirect unauthenticated users away from protected pages
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from login/register
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/", nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  /**
   * Skip middleware on:
   *   - Next.js internals (_next/static, _next/image)
   *   - API routes we want to keep open (/api/auth/* is handled by NextAuth)
   *   - Static assets (images, icons, fonts…)
   */
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
