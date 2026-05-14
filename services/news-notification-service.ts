import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function submitNewsNotificationForm(email: string): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/news-notification/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response.json();

      if (
        errorData?.errorMessage &&
        typeof errorData.errorMessage === "object"
      ) {
        throw {
          isValidationError: true,
          message: "An unexpected error occurred.",
          errors: errorData.errorMessage,
        };
      }

      throw new Error(
        errorData?.message ||
          `[${response.status}] Failed to submit news notification form: ${response.statusText}`,
      );
    }

    return await response.json();
  } catch (error) {
    console.error("[submitNewsNotificationForm]", error);
    throw error;
  }
}
