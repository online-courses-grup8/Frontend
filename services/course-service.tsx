import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { mapApiToCourseProps } from "@/lib/mappers/CourseMapper";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_COURSES: PaginatedResponse<CourseCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

export async function getCourseById(id: string): Promise<unknown | null> {
  try {
    return await fetchJson(`${API_BASE_URL}/courses/${id}`, REVALIDATE.LONG);
  } catch (error: any) {
    // 404 is expected (course not found) — return null instead of throwing
    if (error.message?.startsWith("[404]")) return null;
    throw error;
  }
}

export async function fetchCourses(
  page: number,
  limit: number,
): Promise<PaginatedResponse<CourseCardProps>> {
  try {
    const data = await fetchJson<{
      results: any[];
      totalPages: number;
      currentPage: number;
      totalItems: number;
    }>(`${API_BASE_URL}/api/v1/courses/?page=${page}&limit=${limit}`);
    return {
      ...data,
      results: data.results.map((item) => mapApiToCourseProps(item)),
    };
  } catch (error) {
    console.error("[fetchCourses]", error);
    return { ...EMPTY_COURSES, currentPage: page };
  }
}
