import { EventCardProps } from "@/types/event/EventCard";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";

/**
 * Maps and transforms raw Event API data into the EventCardProps interface format.
 *
 * @param {any} apiData - The raw event data object returned from the backend.
 * @returns {EventCardProps} A formatted object ready to be passed as props to an EventCard component.
 */
export const mapApiToEventProps = (apiData: any): EventCardProps => {
  const eventDate = new Date(apiData.date);

  // Format month to short name (e.g., "Oct")
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = monthNames[eventDate.getMonth()];
  const day = String(eventDate.getDate());
  const year = String(eventDate.getFullYear());

  // Format time range (e.g., "09:00 - 17:00")
  // start_time and end_time are in "HH:mm:ss" format, so we just take the first 5 characters
  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    return timeStr.substring(0, 5); // "09:00:00" -> "09:00"
  };

  const timeRange = `${formatTime(apiData.start_time)} - ${formatTime(apiData.end_time)}`;

  return {
    slug: apiData.slug,
    year: year,
    day: day,
    month: month,
    title: apiData.title,
    link: `/events/${apiData.slug}`,
    timeRange: timeRange,
    description: apiData.description,
  };
};

/**
 * Adapts the standardized raw API response containing a payload with paginated events.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<EventCardProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number
): PaginatedResponse<EventCardProps> => {
  return adaptPaginatedResponse(rawResponse, mapApiToEventProps, limit, page);
};
