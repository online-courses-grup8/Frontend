/**
 * Utility to extract a user-friendly error message from a backend response.
 * Handles strings, objects with detail, and nested objects with arrays (DRF style).
 */
export function extractErrorMessage(data: any): string | undefined {
  if (!data) return undefined;

  const error = data.errorMessage || data.error || data.message || data.detail;

  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    // If it's a standard detail object
    if (typeof error.detail === "string") return error.detail;

    // If it's a field-error object, join the first message from each field
    const messages = Object.values(error)
      .map((val: any) => (Array.isArray(val) ? val[0] : val))
      .filter((val) => typeof val === "string");

    if (messages.length > 0) return messages.join(" ");
  }

  return undefined;
}

/**
 * Utility to extract field-level errors and map them to frontend keys.
 * Maps snake_case (backend) to camelCase (frontend).
 */
export function extractFieldErrors(data: any): Record<string, string> | undefined {
  const error = data.errorMessage || data.error;

  if (error && typeof error === "object" && !error.detail) {
    const formatted: Record<string, string> = {};

    for (const [key, value] of Object.entries(error)) {
      // Map common backend snake_case keys to frontend camelCase
      let frontendKey = key;
      if (key === "first_name") frontendKey = "firstName";
      if (key === "last_name") frontendKey = "lastName";

      // Extract the first error message if it's an array
      if (Array.isArray(value) && value.length > 0) {
        formatted[frontendKey] = value[0];
      } else if (typeof value === "string") {
        formatted[frontendKey] = value;
      }
    }

    return Object.keys(formatted).length > 0 ? formatted : undefined;
  }

  return undefined;
}
