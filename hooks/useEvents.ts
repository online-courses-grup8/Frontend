"use client";
import { adaptRawDataResponse } from "@/lib/AdaptRawDataResponse";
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
        // Using adaptRawDataResponse for consistency with other hooks
        const data = adaptRawDataResponse(res, currentPage);
        
        // Note: fetchEvents already maps the results, but adaptRawDataResponse 
        // might be expecting raw results if it re-calculates things.
        // However, in useCourses it seems to work fine.
        setEvents(res.results);
        setTotalPages(res.totalPages || data.totalPages);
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
