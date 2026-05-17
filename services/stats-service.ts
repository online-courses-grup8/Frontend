import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { SiteStats } from "@/types/stats";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Fetches the site stats from the backend API.
 *
 * @returns {Promise<SiteStats | null>} A promise that resolves to the SiteStats or null if an error occurs.
 */
export async function fetchStats(): Promise<SiteStats | null> {
  try {
    const data = await fetchJson<any>(`${API_BASE_URL}/api/v1/stats/`, REVALIDATE.LONG);

    if (data && typeof data === "object" && "payload" in data) {
      return data.payload || null;
    }

    return null;
  } catch (error) {
    console.error("[fetchStats]", error);
    return null;
  }
}
