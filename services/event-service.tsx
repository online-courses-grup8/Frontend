import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { adaptRawResponse } from "@/lib/mappers/EventMapper";
import { EventCardProps, UpcomingEventProps } from "@/types/event/EventCard";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_EVENTS: PaginatedResponse<EventCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

const EMPTY_UPCOMING_EVENTS: PaginatedResponse<UpcomingEventProps> = {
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
    const data = await fetchJson<any>(
      `${API_BASE_URL}/api/v1/events/?page=${page}&limit=${limit}`,
    );

    return adaptRawResponse(data, limit, page);
  } catch (error) {
    console.error("[fetchEvents]", error);
    return { ...EMPTY_EVENTS, currentPage: page };
  }
}

/**
 * Fetches a paginated list of upcoming events.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The number of items per page.
 * @returns {Promise<PaginatedResponse<UpcomingEventProps>>} Paginated upcoming events data.
 */
export async function fetchUpcomingEvents(
  page: number,
  limit: number,
): Promise<PaginatedResponse<UpcomingEventProps>> {
  try {
    const data = await fetchJson<any>(
      `${API_BASE_URL}/api/v1/events/upcoming/?page=${page}&limit=${limit}`,
    );

    const payload = data?.payload || {};
    const resultsData = Array.isArray(payload) ? payload : (payload.results || []);
    
    const results = resultsData.map((apiData: any): UpcomingEventProps => ({
      id: apiData.id,
      title: apiData.title,
      slug: apiData.slug,
      description: apiData.description,
      image: apiData.image,
      category: apiData.category,
      timeRange: apiData.timeRange || "",
    }));

    const totalItems = typeof payload.count === 'number' ? payload.count : results.length;
    const totalPages = Math.ceil(totalItems / limit);

    return {
      results,
      totalItems,
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("[fetchUpcomingEvents]", error);
    return { ...EMPTY_UPCOMING_EVENTS, currentPage: page };
  }
}

