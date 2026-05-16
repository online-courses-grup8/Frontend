import { adaptRawResponse } from "@/lib/mappers/MyCourseMapper";
import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_ENROLLED_COURSES: PaginatedResponse<EnrolledCourseProps> = {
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
): Promise<PaginatedResponse<EnrolledCourseProps>> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1/profile/my-courses/?page=${page}&limit=${limit}`,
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

    return adaptRawResponse(data, limit, page);
  } catch (err) {
    console.error("[getEnrolledCourses]", err);
    return { ...EMPTY_ENROLLED_COURSES, currentPage: page };
  }
}

/**
 * Fetches the curriculum for a specific enrolled course.
 * 
 * @param accessToken - The JWT access token.
 * @param slug - The unique slug of the course.
 * @returns The curriculum API response.
 */
export async function getCourseCurriculum(
  accessToken: string,
  slug: string
): Promise<any> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1/profile/my-courses/${slug}/curriculum/`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.error(`[getCourseCurriculum] HTTP ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("[getCourseCurriculum]", err);
    return null;
  }
}

/**
 * Marks a lesson as completed for the user.
 * 
 * @param accessToken - The JWT access token.
 * @param slug - The course slug.
 * @param lessonId - The ID of the lesson.
 * @returns A response message.
 */
export async function completeLesson(
  accessToken: string,
  slug: string,
  lessonId: number
): Promise<{ message: string } | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/v1/profile/my-courses/${slug}/lessons/${lessonId}/complete/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({}),
      }
    );

    if (!res.ok) {
      console.error(`[completeLesson] HTTP ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("[completeLesson]", err);
    return null;
  }
}
