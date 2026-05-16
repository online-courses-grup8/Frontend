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
export function extractFieldErrors(
  data: any,
): Record<string, string> | undefined {
  if (!data) return undefined;

  // Check common error wrappers, or fall back to the root object
  const error = data.errorMessage || data.error || (typeof data === "object" ? data : null);

  if (error && typeof error === "object" && !Array.isArray(error)) {
    const formatted: Record<string, string> = {};

    for (const [key, value] of Object.entries(error)) {
      // 'detail' is a general error message in DRF, not a field error
      if (key === "detail") continue;

      // 1. Map common backend snake_case keys to frontend camelCase
      let frontendKey = key;
      if (key === "first_name") frontendKey = "firstName";
      if (key === "last_name") frontendKey = "lastName";
      if (key === "phone_number") frontendKey = "phone";
      if (key === "current_password") frontendKey = "oldPassword";
      if (key === "new_password") frontendKey = "newPassword";
      if (key === "confirm_new_password") frontendKey = "newPassword2";

      // 2. Extract the first error message if it's an array, or the string itself
      if (Array.isArray(value) && value.length > 0) {
        if (typeof value[0] === "string") {
          formatted[frontendKey] = value[0];
        }
      } else if (typeof value === "string") {
        formatted[frontendKey] = value;
      }
    }

    return Object.keys(formatted).length > 0 ? formatted : undefined;
  }

  return undefined;
}
