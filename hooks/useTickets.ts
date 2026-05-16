"use client";
import { fetchMyTickets, registerForEvent } from "@/services/ticket-service";
import { TicketProps } from "@/types/event/Ticket";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

/**
 * A custom hook for fetching and paginating user tickets.
 *
 *
 *
 * @param {number} initialLimit - Items per page.
 * @returns {Object} Ticket state and pagination controls.
 */
export const useTickets = (initialLimit: number = 6) => {
  const { data: session } = useSession();
  const [tickets, setTickets] = useState<TicketProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    const accessToken = (session?.user as any)?.accessToken;
    if (!accessToken) return;
    console.log("[useTickets] Fetching tickets with accessToken:", accessToken);
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchMyTickets(
          currentPage,
          initialLimit,
          accessToken,
        );
        // adaptRawDataResponse handles count to totalPages conversion if needed
        const adapted = adaptRawDataResponse(res, currentPage);

        const res = await fetchMyTickets(
          currentPage,
          initialLimit,
          accessToken,
        );

        console.log("[useTickets] Fetched tickets:", res);
        setTickets(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useTickets]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit, session]);

  const registerTicket = async (eventSlug: string) => {
    const accessToken = (session?.user as any)?.accessToken;
    if (!accessToken) {
      toast.error("Please login to register for this event.");
      return;
    }

    setIsRegistering(true);

    const registrationPromise = registerForEvent(eventId, accessToken);

    const registrationPromise = registerForEvent(eventSlug, accessToken);

    toast.promise(registrationPromise, {
      loading: "Registering for event...",
      success: (data) => {
        if (data.success) {
          return data.message;
        } else {
          throw new Error(data.message);
        }
      },
      error: (err) => err.message || "An error occurred during registration.",
    });

    try {
      await registrationPromise;
    } catch (error) {
      // Error is already handled by toast.promise
    } finally {
      setIsRegistering(false);
    }
  };

  return {
    tickets,
    currentPage,
    totalPages,
    setCurrentPage,
    loading,
    registerTicket,
    isRegistering,
  return {
    tickets,
    currentPage,
    totalPages,
    setCurrentPage,
    loading,
    registerTicket,
    isRegistering,
  };
};
