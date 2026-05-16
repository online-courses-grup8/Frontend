import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToFaqProps } from "@/lib/mappers/FaqMapper";
import { FaqProps } from "@/types/faq/FaqProps";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_FAQS: PaginatedResponse<FaqProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

/**
 * Fetches a specific FAQ by ID.
 *
 * @param {string | number} id - The FAQ ID.
 * @returns {Promise<FaqProps | null>} The FAQ data or null if not found.
 */
export async function getFaqById(id: string | number): Promise<FaqProps | null> {
  try {
    const data = await fetchJson<any>(`${API_BASE_URL}/api/v1/faqs/${id}`, REVALIDATE.LONG);
    return mapApiToFaqProps(data);
  } catch (error: any) {
    // 404 is expected (FAQ not found) — return null instead of throwing
    if (error.message?.startsWith("[404]")) return null;
    throw error;
  }
}

/**
 * Fetches a paginated list of FAQs.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The number of items per page.
 * @returns {Promise<PaginatedResponse<FaqProps>>} Paginated FAQs data.
 */
export async function fetchFaqs(
  page: number = 1,
  limit: number = 10,
): Promise<PaginatedResponse<FaqProps>> {
  try {
    const data = await fetchJson<{
      results: any[];
      totalPages: number;
      currentPage: number;
      totalItems: number;
    }>(`${API_BASE_URL}/api/v1/faqs/?page=${page}&limit=${limit}`);
    
    return {
      ...data,
      results: data.results.map((item) => mapApiToFaqProps(item)),
    };
  } catch (error) {
    console.error("[fetchFaqs]", error);
    return { ...EMPTY_FAQS, currentPage: page };
  }
}

/**
 * Fetches all FAQs without pagination.
 *
 * @returns {Promise<FaqProps[]>} Array of FAQs.
 */
export async function fetchAllFaqs(): Promise<FaqProps[]> {
  try {
    const data = await fetchJson<any>(`${API_BASE_URL}/api/v1/faqs/`, REVALIDATE.LONG);
    
    // Support both an array response and a wrapped response { results: [] }
    const faqs = Array.isArray(data) ? data : (data.results || []);
    return faqs.map((item: any) => mapApiToFaqProps(item));
  } catch (error) {
    console.error("[fetchAllFaqs]", error);
    return [];
  }
}
