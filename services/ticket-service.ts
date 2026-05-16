import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToTicketProps } from "@/lib/mappers/TicketMapper";
import { PaginatedResponse } from "@/types/PaginationProps";
import { TicketProps } from "@/types/event/Ticket";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_TICKETS: PaginatedResponse<TicketProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

export async function fetchMyTickets(
  page: number,
  limit: number,
  accessToken: string,
): Promise<PaginatedResponse<TicketProps>> {
  try {
    const data = await fetchJson<{
      status: number;
      payload: any[];
      errorMessage: any;
      totalPages?: number;
      currentPage?: number;
      totalItems?: number;
    }>(
      `${API_BASE_URL}/api/v1/profile/my-events/?page=${page}&limit=${limit}`,
      REVALIDATE.SHORT,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const results = (data.payload ?? []).map((item) => mapApiToTicketProps(item));

    return {
      results,
      totalPages: data.totalPages ?? 1,
      currentPage: data.currentPage ?? page,
      totalItems: data.totalItems ?? results.length,
    };
  } catch (error) {
    console.error("[fetchMyTickets]", error);
    return { ...EMPTY_TICKETS, currentPage: page };
  }
}

export async function registerForEvent(
  eventSlug: string,
  accessToken: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/events/${eventSlug}/register/`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message:
          result.errorMessage?.detail || result.detail || "Registration failed",
      };
    }

    return {
      success: true,
      message: result.message || "Registration successful!",
    };
  } catch (error) {
    console.error("[registerForEvent]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}
