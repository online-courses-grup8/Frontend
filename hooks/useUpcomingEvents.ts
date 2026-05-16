"use client";
import { fetchUpcomingEvents } from "@/services/event-service";
import { UpcomingEventProps } from "@/types/event/EventCard";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating upcoming events.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the upcoming event list, pagination state, and loading status.
 */
export const useUpcomingEvents = (initialLimit: number = 6) => {
  const [events, setEvents] = useState<UpcomingEventProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchUpcomingEvents(currentPage, initialLimit);
        console.log("[useUpcomingEvents] Fetched upcoming events:", res);
        setEvents(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useUpcomingEvents]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { events, currentPage, totalPages, setCurrentPage, loading };
};
