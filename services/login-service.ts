import { LoginFormValues } from "@/lib/validations/login";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function submitLoginForm(data: LoginFormValues): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      if (errorData?.error && typeof errorData.error === "object") {
        throw {
          isValidationError: true,
          message: "Please fix the validation errors below.",
          errors: errorData.error,
        };
      }

      throw new Error(
        errorData?.message || `[${response.status}] Failed to login: ${response.statusText}`
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.error("[submitLoginForm]", error);
    throw error;
  }
}
