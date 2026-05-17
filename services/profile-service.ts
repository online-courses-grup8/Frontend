import { extractErrorMessage } from "@/lib/error-utils";
import { mapToUserProfile } from "@/lib/mappers/ProfileMapper";
import { UserProfile } from "@/types/profile/UserProfile";
import { adaptRawResponse as adaptCoursesResponse } from "@/lib/mappers/CourseMapper";
import { adaptRawResponse as adaptTeachersResponse } from "@/lib/mappers/TeacherMapper";
import { PaginatedResponse } from "@/types/PaginationProps";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import { EventCardProps } from "@/types/event/EventCard";


const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  profile_image?: string; // Base64 data-URL
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_new_password: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function authHeaders(accessToken: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
}

// ─── API Calls ────────────────────────────────────────────────────────────────

/**
 * GET /api/v1/profile/
 * Fetches the full profile of the currently authenticated user.
 * The backend wraps the data in { status, payload, errorMessage }.
 */
export async function fetchProfile(accessToken: string): Promise<UserProfile> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/profile/`, {
      headers: authHeaders(accessToken),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        extractErrorMessage(data) ?? `Request failed (${response.status})`,
      );
    }

    // Unwrap the envelope: { status, payload, errorMessage }
    const raw = data?.payload ?? data;
    return mapToUserProfile(raw);
  } catch (error) {
    console.error("[fetchProfile]", error);
    throw error;
  }
}

/**
 * PATCH /api/v1/profile/update/
 * Updates the authenticated user's profile fields (first/last name, phone, avatar).
 */
export async function updateProfile(
  payload: UpdateProfilePayload,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const requestUrl = `${API_BASE_URL}/api/v1/profile/update/`;
    const headers = authHeaders(accessToken);

    // Safely prepare the payload for logging so we don't flood the terminal with a giant Base64 string
    const logPayload = { ...payload };
    if (logPayload.profile_image) {
      logPayload.profile_image = `${logPayload.profile_image.substring(0, 60)}... [TRUNCATED BASE64, total length: ${logPayload.profile_image.length}]`;
    }

    console.log("[updateProfile] >>> SENDING REQUEST TO BACKEND >>>");
    console.log("[updateProfile] URL:", requestUrl);
    console.log("[updateProfile] Headers:", {
      ...headers,
      Authorization: `Bearer ${accessToken.substring(0, 15)}... [TRUNCATED]`
    });
    console.log("[updateProfile] Payload:", logPayload);

    const response = await fetch(requestUrl, {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload),
    });

    console.log(`[updateProfile] HTTP Status: ${response.status} ${response.statusText}`);

    const responseText = await response.text();

    let result: any = null;
    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error("[updateProfile] Failed to parse JSON response:", parseError);
      console.error("[updateProfile] Raw response was:", responseText);
      return {
        success: false,
        message: `Server returned status ${response.status}: ${response.statusText || "Error"}`,
        data: { rawResponse: responseText, status: response.status },
      };
    }

    if (!response.ok) {
      console.warn("[updateProfile] Backend returned error status:", response.status, result);
      return {
        success: false,
        message: extractErrorMessage(result) || `Update failed (Status ${response.status})`,
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Profile updated successfully!",
      data: result,
    };
  } catch (error) {
    console.error("[updateProfile] Network exception / request failed:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "A network error occurred.",
    };
  }
}

/**
 * POST /api/v1/auth/password/change/
 * Changes the authenticated user's password.
 */
export async function changePassword(
  payload: ChangePasswordPayload,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/profile/change-password/`,
      {
        method: "PUT",
        headers: authHeaders(accessToken),
        body: JSON.stringify(payload),
      },
    );
    console.log(response);
    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(result) || "Password change failed",
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Password changed successfully!",
      data: result,
    };
  } catch (error) {
    console.error("[changePassword]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}

/**
 * DELETE /api/v1/profile/delete/
 * Permanently deletes the authenticated user's account.
 * Requires the current password for confirmation.
 */
export async function deleteAccount(
  password: string,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/profile/delete/`, {
      method: "DELETE",
      headers: authHeaders(accessToken),
      body: JSON.stringify({ password }),
    });

    // 204 No Content — success with no body
    if (response.status === 204) {
      return { success: true, message: "Account deleted successfully." };
    }

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(result) || "Account deletion failed",
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Account deleted successfully.",
      data: result,
    };
  } catch (error) {
    console.error("[deleteAccount]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}

// ─── Personalized Dashboard API Calls ──────────────────────────────────────────

const EMPTY_COURSES: PaginatedResponse<CourseCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
};

const EMPTY_TEACHERS: PaginatedResponse<TeacherCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
};

const EMPTY_EVENTS: PaginatedResponse<EventCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
};

/**
 * GET /api/v1/profile/my-events/
 * Fetches events associated with the authenticated user.
 */
export async function getMyEvents(
  accessToken: string,
  page: number = 1,
  limit: number = 6
): Promise<PaginatedResponse<EventCardProps>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/profile/my-events/?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: authHeaders(accessToken),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error(`[getMyEvents] HTTP ${response.status}`);
      return { ...EMPTY_EVENTS, currentPage: page };
    }

    const data = await response.json();
    const payload = data?.payload || {};
    const resultsData = Array.isArray(payload) ? payload : (payload.results || []);
    console.log("my events: ", resultsData);

    const results = resultsData.map((apiData: any): EventCardProps => {
      const eventObj = apiData.event || {};
      return {
        slug: eventObj.slug || "",
        year: eventObj.year || "",
        day: eventObj.day || "",
        month: eventObj.month || "",
        title: eventObj.title || "",
        link: `/events/${eventObj.slug || ""}`,
        timeRange: eventObj.timeRange || "",
        description: eventObj.description || eventObj.location || "Registered Event",
      };
    });

    const totalItems = typeof payload.count === "number" ? payload.count : results.length;
    const totalPages = Math.ceil(totalItems / limit);

    return {
      results,
      totalItems,
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("[getMyEvents]", error);
    return { ...EMPTY_EVENTS, currentPage: page };
  }
}

/**
 * GET /api/v1/profile/recommended-courses/
 * Fetches recommended courses for the authenticated user.
 */
export async function getRecommendedCourses(
  accessToken: string,
  page: number = 1,
  limit: number = 6
): Promise<PaginatedResponse<CourseCardProps>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/profile/recommended-courses/?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: authHeaders(accessToken),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error(`[getRecommendedCourses] HTTP ${response.status}`);
      return { ...EMPTY_COURSES, currentPage: page };
    }

    const data = await response.json();
    return adaptCoursesResponse(data, limit, page);
  } catch (error) {
    console.error("[getRecommendedCourses]", error);
    return { ...EMPTY_COURSES, currentPage: page };
  }
}

/**
 * GET /api/v1/profile/my-instructors/
 * Fetches instructors for the authenticated user.
 */
export async function getMyInstructors(
  accessToken: string,
  page: number = 1,
  limit: number = 6
): Promise<PaginatedResponse<TeacherCardProps>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/profile/my-instructors/?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: authHeaders(accessToken),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error(`[getMyInstructors] HTTP ${response.status}`);
      return { ...EMPTY_TEACHERS, currentPage: page };
    }

    const data = await response.json();
    return adaptTeachersResponse(data, limit, page);
  } catch (error) {
    console.error("[getMyInstructors]", error);
    return { ...EMPTY_TEACHERS, currentPage: page };
  }
}

