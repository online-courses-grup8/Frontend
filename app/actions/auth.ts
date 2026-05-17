"use server";

import { signIn, signOut } from "@/auth";
import mapRegisterData from "@/lib/mappers/RegisterMapper";
import { validateLoginForm } from "@/lib/validations/login";
import { validateRegisterForm } from "@/lib/validations/register";
import { AuthError } from "next-auth";
import { extractErrorMessage, extractFieldErrors } from "@/lib/error-utils";

export interface LoginActionState {
  errors?: Record<string, string>;
  message?: string;
}

/**
 * Server Action that validates credentials locally, then delegates
 * to NextAuth's `signIn`.  This keeps secrets server-side and allows
 * the form to use React's `useActionState` hook for pending/error states.
 */
export async function loginAction(
  _prev: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // 1. Client-style validation on the server
  const errors = validateLoginForm({ email, password });
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  // 2. Call backend directly (Similar to registerAction)
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json().catch(() => null);

    // 3. Handle Errors based on !res.ok
    if (!res.ok) {
      const fieldErrors = extractFieldErrors(data);
      const generalMessage = extractErrorMessage(data);

      if (fieldErrors) {
        return {
          errors: fieldErrors,
          message: "Please fix the validation errors below.",
        };
      }

      return {
        message: generalMessage ?? `Login failed (${res.status})`,
      };
    }

    // 4. Success — Delegate to NextAuth for session creation
    // We pass the successful data (tokens) to NextAuth via the credentials provider
    try {
      await signIn("credentials", {
        preAuthData: JSON.stringify(data), // Pass the response to authorize()
        redirect: false,
      });
      return {};
    } catch (err) {
      if (err instanceof AuthError) {
        return { message: "Session creation failed. Please try again." };
      }
      throw err;
    }
  } catch (err) {
    console.error("[loginAction] Unexpected error:", err);
    return { message: "Something went wrong. Please try again." };
  }
}

/**
 * Server Action for signing out.
 * Can be called from a `<form action={logoutAction}>` button.
 */
export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}

// ─── Register ────────────────────────────────────────────────────────────────

export interface RegisterActionState {
  errors?: Record<string, string>;
  message?: string;
  /** First name echoed back so the success screen can greet the user. */
  firstName?: string;
  /** True if the user was automatically signed in after registration. */
  isLoggedIn?: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Server Action that validates the registration fields then calls the backend.
 * Returns field-level errors or a top-level message on failure.
 */
export async function registerAction(
  _prev: RegisterActionState,
  formData: FormData,
): Promise<RegisterActionState> {
  const firstName = (formData.get("firstName") as string) ?? "";
  const lastName = (formData.get("lastName") as string) ?? "";
  const email = (formData.get("email") as string) ?? "";
  const phoneNumber = (formData.get("phoneNumber") as string) ?? "";
  const password = (formData.get("password") as string) ?? "";
  const confirm = (formData.get("confirm") as string) ?? "";
  const avatar = (formData.get("avatar") as string) ?? "";

  // 1. Client-style validation on the server
  const errors = validateRegisterForm({
    firstName,
    lastName,
    email,
    phoneNumber,
    password,
    confirm,
  });
  if (Object.keys(errors).length > 0) {
    return { errors, firstName };
  }
  // 2. Call backend
  try {

    const res = await fetch(`${API_BASE_URL}/api/v1/auth/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        mapRegisterData({
          firstName,
          lastName,
          email,
          phoneNumber,
          password,
          confirm,
          profileImage: avatar,
        }),
      ),
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      console.log("backend register failure response:", data);
      const fieldErrors = extractFieldErrors(data);
      const generalMessage = extractErrorMessage(data);

      if (fieldErrors) {
        return {
          errors: fieldErrors,
          message: "Please fix the validation errors below.",
          firstName,
        };
      }

      return {
        message: generalMessage ?? `Registration failed (${res.status})`,
        firstName,
      };
    }

    // Success — Handle auto-login if tokens are present in the response
    const accessToken =
      data?.payload?.access ?? data?.access ?? data?.accessToken;
    if (accessToken) {
      try {
        await signIn("credentials", {
          preAuthData: JSON.stringify(data),
          redirect: false,
        });
        return { firstName, isLoggedIn: true };
      } catch (err) {
        console.error("[registerAction] Auto-login failed:", err);
        // Fallback to manual login if auto-login fails for some reason
        return { firstName, isLoggedIn: false };
      }
    }

    // Success — return firstName so the success screen can personalise the greeting
    return { firstName };
  } catch (err) {
    console.error("[registerAction] Unexpected error:", err);
    return { message: "Something went wrong. Please try again.", firstName };
  }
}
