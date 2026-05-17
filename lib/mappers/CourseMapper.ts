import { CourseCardProps } from "@/types/course/CourseCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";


/**
 * Maps and transforms raw Course API data into the CourseCardProps interface format.
 *
 * @param {any} apiData - The raw course data object returned from the backend.
 * @returns {CourseCardProps} A formatted object ready to be passed as props to a CourseCard component.
 */

export const mapApiToCourseProps = (apiData: any): CourseCardProps => {
  return {
    slug: apiData.slug,
    title: apiData.title,
    // Mapping thumbnail to imageName
    imageName: apiData.thumbnail,

    // Formatting duration: 800 (assumed minutes) -> "13h 20m"
    // If you prefer just the number as a string: duration: String(apiData.duration)
    duration: `${Math.floor(apiData.duration / 60)}h ${apiData.duration % 60}m`,

    // Capitalizing "beginner" -> "Beginner"
    level: apiData.level.charAt(0).toUpperCase() + apiData.level.slice(1),

    // Converting "39.99" string to number
    price: parseFloat(apiData.price),

    // Mapping snake_case to camelCase
    students: apiData.student_count,
    lessons: apiData.lesson_count,

    // Flattening the instructor object
    authorName: apiData.instructor.name,
    authorImageName: apiData.instructor.photo || "/assets/default-avatar.png",
    authorSlug: apiData.instructor.slug,

    rating: apiData.rating,

    // Setting a default currency since it's missing in API
    currency: "$",

    // Mapping category information
    categorySlug: apiData.category?.slug,
    categoryName: apiData.category?.name,
  };
};

/**
 * Adapts the standardized raw API response containing a payload with paginated courses.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<CourseCardProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number
): PaginatedResponse<CourseCardProps> => {
  return adaptPaginatedResponse(rawResponse, mapApiToCourseProps, limit, page);
};
