import { handlers } from "@/auth";

/**
 * Route handler for NextAuth's built-in endpoints:
 *   GET  /api/auth/session
 *   POST /api/auth/signin
 *   POST /api/auth/signout
 *   GET  /api/auth/csrf
 *   GET  /api/auth/providers
 *   GET/POST /api/auth/callback/:provider
 */
export const { GET, POST } = handlers;
