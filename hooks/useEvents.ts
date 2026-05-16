"use client";
import { fetchEvents } from "@/services/event-service";
import { EventCardProps } from "@/types/event/EventCard";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating events.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the event list, pagination state, and loading status.
 */
export const useEvents = (initialLimit: number = 6) => {
  const [events, setEvents] = useState<EventCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchEvents(currentPage, initialLimit);
        console.log("[useEvents] Fetched events:", res);
        setEvents(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useEvents]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { events, currentPage, totalPages, setCurrentPage, loading };
};
