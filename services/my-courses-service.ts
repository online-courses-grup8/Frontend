import { mapToEnrolledCourse } from "@/lib/mappers/MyCourseMapper";
import { EnrolledCourse } from "@/types/course/EnrolledCourse";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_ENROLLED_COURSES: PaginatedResponse<EnrolledCourse> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

/**
 * Fetches the list of courses the currently logged-in user is enrolled in.
 *
 * This function runs ONLY on the server (called from a Server Component).
 * It forwards the user's short-lived JWT access token in the Authorization
 * header so Django can identify the caller.
 *
 * @param accessToken - The JWT access token stored in the NextAuth session.
 * @param page - The page number to fetch.
 * @param limit - The number of items per page.
 * @returns A paginated response of enrolled courses.
 */
export async function getEnrolledCourses(
  accessToken: string,
  page: number = 1,
  limit: number = 6,
): Promise<PaginatedResponse<EnrolledCourse>> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1/enrollments/my-courses/?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      },
    );

    if (!res.ok) {
      console.error(`[getEnrolledCourses] HTTP ${res.status}`);
      return { ...EMPTY_ENROLLED_COURSES, currentPage: page };
    }

    const data = await res.json();

    // The backend is expected to return { results: [...], totalPages, etc. }
    // If it returns a plain array, we wrap it in a PaginatedResponse structure.
    if (Array.isArray(data)) {
      return {
        results: data.map(mapToEnrolledCourse),
        totalPages: 1,
        currentPage: 1,
        totalItems: data.length,
      };
    }

    return {
      results: (data.results ?? []).map(mapToEnrolledCourse),
      totalPages: data.totalPages ?? 0,
      currentPage: data.currentPage ?? page,
      totalItems: data.totalItems ?? 0,
    };
  } catch (err) {
    console.error("[getEnrolledCourses]", err);
    return { ...EMPTY_ENROLLED_COURSES, currentPage: page };
  }
}
