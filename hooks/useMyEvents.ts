"use client";
import { getMyEvents } from "@/services/profile-service";
import { EventCardProps } from "@/types/event/EventCard";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating user-specific events.
 *
 * @param {string} accessToken - The user's JWT access token.
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the event list, pagination state, and loading status.
 */
export const useMyEvents = (accessToken: string, initialLimit: number = 6) => {
  const [events, setEvents] = useState<EventCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await getMyEvents(accessToken, currentPage, initialLimit);
        console.log("[useMyEvents] Fetched events:", res);
        setEvents(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useMyEvents]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [accessToken, currentPage, initialLimit]);

  return { events, currentPage, totalPages, setCurrentPage, loading };
};
