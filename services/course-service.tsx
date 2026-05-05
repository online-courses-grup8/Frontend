import { mapApiToCourseProps } from "@/lib/mappers/CourseMapper";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCourseById(id: string) {
  const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    // Next.js specific caching options:
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error("Failed to fetch data from external API");
  }

  return response.json();
}

export const fetchCourses = async (
  page: number,
  limit: number,
): Promise<PaginatedResponse<CourseCardProps>> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/courses/?page=${page}&limit=${limit}`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch courses: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      ...data,
      results: data.results.map((item: any) => mapApiToCourseProps(item)),
    };
  } catch (error) {
    console.error("Course Fetch Error:", error);

    return {
      results: [],
      totalPages: 0,
      currentPage: page,
      totalItems: 0,
    };
  }
};
