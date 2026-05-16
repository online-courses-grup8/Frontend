/**
 * Adapts raw course API data into a structured pagination object.
 *
 * @param {any} apiData - The raw response object from the API.
 * @param {number} page - The current page number (defaults to 1).
 * @returns {Object} An object containing formatted results and pagination metadata.
 */

export const adaptRawDataResponse = (apiData: any, page = 1) => {
  const limit = Number(6);

  return {
    results: apiData.results || [],
    totalPages: Math.ceil(apiData.results.length / limit),
    currentPage: page,
    totalItems: apiData.count,
  };
};
