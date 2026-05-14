import { ContactRequest } from "@/types/contact/contact-request";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function submitContactForm(data: ContactRequest): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/contact/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();

      if (
        errorData?.errorMessage &&
        typeof errorData.errorMessage === "object"
      ) {
        throw {
          isValidationError: true,
          message: "Please fix the validation errors below.",
          errors: errorData.errorMessage,
        };
      }

      throw new Error(
        errorData?.message ||
          `[${response.status}] Failed to submit contact form: ${response.statusText}`,
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.error("[submitContactForm]", error);
    throw error;
  }
}
