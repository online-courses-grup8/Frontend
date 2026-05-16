import { PaginatedResponse } from "@/types/PaginationProps";

/**
 * A generic adapter for standardized paginated API responses.
 * 
 * @param rawResponse - The full response object from the backend.
 * @param mapFn - The function to map individual items from API format to Props format.
 * @param limit - The items per page used in the request.
 * @param page - Optional current page number if known.
 * @returns A PaginatedResponse object containing mapped results and metadata.
 */
export const adaptPaginatedResponse = <T, U>(
  rawResponse: any,
  mapFn: (item: T) => U,
  limit: number = 6,
  page?: number
): PaginatedResponse<U> => {
  const payload = rawResponse?.payload || {};
  
  // Handle cases where payload might be the results array directly OR contains a results object
  const resultsData = Array.isArray(payload) ? payload : (payload.results || []);
  const results = resultsData.map(mapFn);
  
  const totalItems = typeof payload.count === 'number' ? payload.count : results.length;
  const totalPages = Math.ceil(totalItems / limit);

  // Use provided page or try to infer from next/previous links
  let currentPage = page || 1;

  if (!page && !Array.isArray(payload)) {
    if (payload.next) {
      const nextPageMatch = payload.next.match(/[?&]page=(\d+)/);
      if (nextPageMatch) {
        currentPage = parseInt(nextPageMatch[1], 10) - 1;
      }
    } else if (payload.previous) {
      const prevPageMatch = payload.previous.match(/[?&]page=(\d+)/);
      if (prevPageMatch) {
        currentPage = parseInt(prevPageMatch[1], 10) + 1;
      } else {
        currentPage = 2; // Previous exists but no page param usually means page 1
      }
    }
  }

  return {
    results,
    totalItems,
    totalPages,
    currentPage: Math.max(1, currentPage),
  };
};
