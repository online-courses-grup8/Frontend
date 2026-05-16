import { getAssetPath } from "@/lib/assets";
import { NewsCardProps } from "@/types/news/NewsCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";

/**
 * Maps raw API news data to NewsCardProps.
 *
 * @param {any} apiData - The raw news data from the backend.
 * @returns {NewsCardProps} Formatted news card props.
 */
export const mapApiToNewsProps = (apiData: any): NewsCardProps => {
  return {
    image: getAssetPath("img", apiData.thumbnail),
    date: new Date(apiData.created_at).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    title: apiData.title,
    authorName: apiData.author_name,
    authorRole: apiData.author_position,
    authorImg: getAssetPath("img", apiData.author_photo),
    link: apiData.link || `/news/${apiData.slug || apiData.id || ""}`,
  };
};

/**
 * Adapts the standardized raw API response containing a payload with paginated news.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<NewsCardProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number,
): PaginatedResponse<NewsCardProps> => {
  return adaptPaginatedResponse(rawResponse, mapApiToNewsProps, limit, page);
};
