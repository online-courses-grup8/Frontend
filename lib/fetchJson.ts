/** Revalidation TTL values in seconds for Next.js ISR caching. */
export const REVALIDATE = {
  SHORT: 60,
  LONG: 3600,
} as const;

/**
 * Performs a GET request and returns the parsed JSON body.
 *
 * - Uses Next.js `{ next: { revalidate } }` for ISR caching.
 * - Throws a descriptive error if the response is not OK so callers
 *   can decide whether to propagate or return a safe fallback.
 *
 * @param url        - The full URL to fetch.
 * @param revalidate - Cache TTL in seconds (default: REVALIDATE.LONG = 3600).
 * @param init       - Optional fetch options (headers, method, etc.).
 */
export async function fetchJson<T>(
  url: string,
  revalidate: number = REVALIDATE.LONG,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    next: { revalidate, ...init?.next },
  });

  if (!response.ok) {
    throw new Error(
      `[${response.status}] Failed to fetch: ${url} — ${response.statusText}`,
    );
  }

  return response.json() as Promise<T>;
}
