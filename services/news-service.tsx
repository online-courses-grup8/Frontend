import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToNewsProps } from "@/lib/mappers/NewsMapper";
import { NewsCardProps } from "@/types/news/NewsCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_NEWS: PaginatedResponse<NewsCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

/**
 * Fetches a paginated list of news.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The number of items per page.
 * @returns {Promise<PaginatedResponse<NewsCardProps>>} Paginated news data.
 */
export async function fetchNews(
  page: number,
  limit: number,
): Promise<PaginatedResponse<NewsCardProps>> {
  try {
    const data = await fetchJson<{
      results: any[];
      totalPages: number;
      currentPage: number;
      totalItems: number;
    }>(
      `${API_BASE_URL}/api/v1/blog/?page=${page}&limit=${limit}`,
      REVALIDATE.SHORT,
    );

    return {
      ...data,
      results: data.results.map((item) => mapApiToNewsProps(item)),
    };
  } catch (error) {
    console.error("[fetchNews]", error);
    return { ...EMPTY_NEWS, currentPage: page };
  }
}

/**
 * Fetches a single news item by ID or slug.
 *
 * @param {string} id - The news ID or slug.
 * @returns {Promise<any | null>} The news data or null if not found.
 */
export async function getNewsById(id: string): Promise<any | null> {
  try {
    return await fetchJson(
      `${API_BASE_URL}/api/v1/news/${id}`,
      REVALIDATE.LONG,
    );
  } catch (error: any) {
    if (error.message?.startsWith("[404]")) return null;
    throw error;
  }
}
