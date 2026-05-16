/**
 * Formats a raw phone number string into the +90 5XX XXX XX XX display pattern.
 * Handles both display of existing numbers and "as-you-type" input.
 *
 * Examples:
 *   "05321234567"  → "+90 532 123 45 67"
 *   "5321234567"   → "+90 532 123 45 67"
 *   "905321234567" → "+90 532 123 45 67"
 */
export function formatPhoneNumber(input: string | null | undefined): string {
  if (!input) return "";

  // Strip all non-digit characters
  const digits = input.replace(/\D/g, "");
  let normalized = digits;

  // Handle '0' prefix (convert to 90)
  if (digits.startsWith("0")) {
    normalized = "90" + digits.substring(1);
  }

  // If it starts with '5' but not '90', assume missing '90'
  if (normalized.length > 0 && normalized[0] === "5" && !normalized.startsWith("90")) {
    normalized = "90" + normalized;
  }

  // If not Turkish format (doesn't start with 90), just return original with a '+' if it had one
  if (!normalized.startsWith("90")) {
    return input.startsWith("+") ? "+" + digits : digits;
  }

  // Format: +90 5XX XXX XX XX
  let result = "+90";
  const rest = normalized.substring(2, 12); // Max 10 digits after 90 (e.g., 532 123 45 67)

  if (rest.length > 0) result += " " + rest.substring(0, 3);
  if (rest.length > 3) result += " " + rest.substring(3, 6);
  if (rest.length > 6) result += " " + rest.substring(6, 8);
  if (rest.length > 8) result += " " + rest.substring(8, 10);

  return result;
}
