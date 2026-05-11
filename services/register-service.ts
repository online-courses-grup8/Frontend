import { RegisterFormValues } from "@/lib/validations/register";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function submitRegisterForm(data: RegisterFormValues): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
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
        errorData?.message || `[${response.status}] Failed to register: ${response.statusText}`
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.error("[submitRegisterForm]", error);
    throw error;
  }
}
