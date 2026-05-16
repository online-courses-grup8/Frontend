import { TicketProps } from "@/types/event/Ticket";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";

/**
 * Maps raw API data for a ticket to TicketProps.
 * 
 * @param {any} apiData - Raw data from backend.
 * @returns {TicketProps}
 */
export const mapApiToTicketProps = (apiData: any): TicketProps => {
  // apiData likely contains an 'event' object
  const event = apiData.event || apiData;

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

  // Helper to get date parts if not provided pre-formatted
  const getDatePart = (part: "year" | "day" | "month") => {
    const dateStr = event.date || event.start_date;
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (part === "year") return String(date.getFullYear());
    if (part === "day") return String(date.getDate());
    return monthNames[date.getMonth()];
  };

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    return timeStr.substring(0, 5); // "HH:mm:ss" -> "HH:mm"
  };

  const timeRange =
    event.timeRange ||
    (event.start_time
      ? `${formatTime(event.start_time)} - ${formatTime(event.end_time)}`
      : "");

  return {
    ticketId: apiData.id,
    eventId: event.id,
    slug: event.slug,
    year: event.year || getDatePart("year"),
    day: event.day || getDatePart("day"),
    month: event.month || getDatePart("month"),
    title: event.title,
    timeRange: timeRange,
    location: event.location || "Online",
    imageName: event.imageName || event.thumbnail || event.image,
  };
};

/**
 * Adapts the standardized raw API response containing a payload with paginated tickets.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<TicketProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number
): PaginatedResponse<TicketProps> => {
  return adaptPaginatedResponse(rawResponse, mapApiToTicketProps, limit, page);
};
