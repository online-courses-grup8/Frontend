import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import { adaptRawResponse } from "@/lib/mappers/CourseMapper";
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
  categorySlug?: string,
  search?: string,
): Promise<PaginatedResponse<CourseCardProps>> {
  try {
    let url = `${API_BASE_URL}/api/v1/courses/?page=${page}&limit=${limit}`;

    // If categorySlug is specified and is not "all", use the dedicated by-category endpoint
    if (categorySlug && categorySlug !== "all") {
      url = `${API_BASE_URL}/api/v1/courses/by-category/?category=${categorySlug}&page=${page}&limit=${limit}`;
    }

    if (search && search.trim()) {
      url += `&search=${encodeURIComponent(search.trim())}`;
    }

    const data = await fetchJson<any>(url);
    console.log("[fetchCourses] response data:", data);
    return adaptRawResponse(data, limit, page);
  } catch (error) {
    console.error("[fetchCourses]", error);
    return { ...EMPTY_COURSES, currentPage: page };
  }
}
