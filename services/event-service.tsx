import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToEventProps } from "@/lib/mappers/EventMapper";
import { EventCardProps } from "@/types/event/EventCard";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_EVENTS: PaginatedResponse<EventCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

/**
 * Fetches a paginated list of events.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The number of items per page.
 * @returns {Promise<PaginatedResponse<EventCardProps>>} Paginated events data.
 */
export async function fetchEvents(
  page: number,
  limit: number,
): Promise<PaginatedResponse<EventCardProps>> {
  try {
    const data = await fetchJson<{
      results: any[];
      totalPages: number;
      currentPage: number;
      totalItems: number;
    }>(`${API_BASE_URL}/api/v1/events/?page=${page}&limit=${limit}`);

    return {
      ...data,
      results: data.results.map((item) => mapApiToEventProps(item)),
    };
  } catch (error) {
    console.error("[fetchEvents]", error);
    return { ...EMPTY_EVENTS, currentPage: page };
  }
}
