import { fetchJson } from "@/lib/fetchJson";
import { Category } from "@/types/category";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Fetches the list of course categories from the backend API.
 *
 * @returns {Promise<Category[]>} A promise that resolves to the array of categories.
 */
export async function fetchCategories(): Promise<Category[]> {
  try {
    const data = await fetchJson<any>(`${API_BASE_URL}/api/v1/categories/`);

    // Support the standardized backend envelope structure: { status, payload, errorMessage }
    if (data && typeof data === "object" && "payload" in data) {
      return data.payload || [];
    }

    // Direct array fallback
    if (Array.isArray(data)) {
      return data;
    }

    return [];
  } catch (error) {
    console.error("[fetchCategories]", error);
    return [];
  }
}
