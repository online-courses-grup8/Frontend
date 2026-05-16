import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";

export function mapToEnrolledCourse(raw: any): EnrolledCourseProps {
  return {
    slug: raw.slug ?? "",
    title: raw.title ?? "",

    imageName: raw.thumbnail ?? "default-course.jpg",

    progress: raw.completion_percentage ?? raw.progress ?? 0,

    duration: `${Math.floor(raw.duration / 60)}h ${raw.duration % 60}m`,

    level: raw.level ?? "",

    lessons: raw.lesson_count ?? raw.lessons ?? 0,
    students: raw.student_count ?? raw.students ?? 0,

    authorName: raw.instructor?.name ?? raw.authorName ?? "",
    authorImageName: raw.instructor?.photo ?? raw.authorImageName ?? "",
    authorSlug: raw.instructor?.slug ?? "",

    rating: raw.rating,
  };
}

/**
 * Adapts the standardized raw API response containing a payload with paginated enrolled courses.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<EnrolledCourseProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number,
): PaginatedResponse<EnrolledCourseProps> => {
  return adaptPaginatedResponse(rawResponse, mapToEnrolledCourse, limit, page);
};
