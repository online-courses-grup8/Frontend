import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToEventDetail } from "@/lib/mappers/eventDetailMapper";
import { EventDetail } from "@/types/eventDetails/EventDetail";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
/**
 * Fetches an event by its slug and maps it to the EventDetail format.
 *
 * @param {string} slug - The event slug.
 * @returns {Promise<EventDetail | null>} The event detail data or null if not found.
 */

export async function getEventBySlug(
  slug: string,
): Promise<EventDetail | null> {
  try {
    const data = await fetchJson(
      `${API_BASE_URL}/api/v1/events/${slug}/`,
      REVALIDATE.LONG,
    );
    return mapApiToEventDetail(data);
  } catch (error: any) {
    if (error.message?.startsWith("[404]")) return null;
    throw error;
  }
}
