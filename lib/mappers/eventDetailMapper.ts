import { EventDetail } from "@/types/eventDetails/EventDetail";
import { getAssetPath } from "../assets";

/**
 * Maps raw Event Detail API data into the EventDetail interface format.
 *
 * @param {any} apiData - The raw event detail data object returned from the backend.
 * @returns {EventDetail} A formatted object ready to be used in Event Details page.
 */
export const mapApiToEventDetail = (apiData: any): EventDetail => {
  const eventDate = new Date(apiData.date);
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

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    return timeStr.substring(0, 5); // "10:00:00" -> "10:00"
  };

  return {
    id: apiData.id,
    title: apiData.title,
    slug: apiData.slug,
    description: apiData.description,
    requirements: apiData.requirements,
    requirementsList: apiData.requirements_list || [],
    date: apiData.date,
    startTime: apiData.start_time,
    endTime: apiData.end_time,
    hallNumber: apiData.hall_number,
    location: apiData.location,
    latitude: apiData.latitude,
    longitude: apiData.longitude,
    isOnline: apiData.is_online,
    language: apiData.language,
    phone: apiData.phone,
    email: apiData.email,
    image: getAssetPath("img", apiData.image),
    image2: getAssetPath("img", apiData.image2),
    image3: getAssetPath("img", apiData.image3),

    // Mapped UI fields
    year: String(eventDate.getFullYear()),
    day: String(eventDate.getDate()),
    month: monthNames[eventDate.getMonth()],
    timeRange: `${formatTime(apiData.start_time)} - ${formatTime(apiData.end_time)}`,
  };
};
