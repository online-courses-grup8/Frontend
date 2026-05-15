import { TicketProps } from "@/types/event/Ticket";

/**
 * Maps raw API data for a ticket to TicketProps.
 * 
 * @param {any} apiData - Raw data from backend.
 * @returns {TicketProps}
 */
export const mapApiToTicketProps = (apiData: any): TicketProps => {
  // apiData likely contains an 'event' object
  const event = apiData.event || apiData;
  const eventDate = new Date(event.date || event.start_date);

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    return timeStr.substring(0, 5); // "HH:mm:ss" -> "HH:mm"
  };

  const timeRange = `${formatTime(event.start_time)} - ${formatTime(event.end_time)}`;

  return {
    ticketId: apiData.id,
    eventId: event.id,
    slug: event.slug,
    year: String(eventDate.getFullYear()),
    day: String(eventDate.getDate()),
    month: monthNames[eventDate.getMonth()],
    title: event.title,
    timeRange: timeRange,
    location: event.location || "Online",
    imageName: event.thumbnail || event.image,
  };
};
