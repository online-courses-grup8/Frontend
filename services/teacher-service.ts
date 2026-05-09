import { fetchJson } from "@/lib/fetchJson";
import { mapApiToTeacherProps } from "@/lib/mappers/TeacherMapper";
import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import { PaginatedResponse } from "@/types/PaginationProps";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const EMPTY_TEACHERS: PaginatedResponse<TeacherCardProps> = {
  results: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
} as const;

/**
 * Fetches a paginated list of teachers.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The number of items per page.
 * @returns {Promise<PaginatedResponse<TeacherCardProps>>} A promise that resolves to the paginated teacher data.
 */
export async function fetchTeachers(
  page: number,
  limit: number,
): Promise<PaginatedResponse<TeacherCardProps>> {
  try {
    const data = await fetchJson<{
      results: any[];
      totalPages: number;
      currentPage: number;
      totalItems: number;
    }>(`${API_BASE_URL}/api/v1/instructors/?page=${page}&limit=${limit}`);
    return {
      ...data,
      results: data.results.map((item) => mapApiToTeacherProps(item)),
    };
  } catch (error) {
    console.error("[fetchTeachers]", error);
    return { ...EMPTY_TEACHERS, currentPage: page };
  }
}

export async function fetchAllTeachers(): Promise<TeacherCardProps[]> {
  try {
    const data = await fetchJson<{
      results: any[];
    }>(`${API_BASE_URL}/api/v1/instructors/`);
    // Return the mapped array directly
    return data.results.map((item) => mapApiToTeacherProps(item));
  } catch (error) {
    console.error("[fetchTeachers]", error);
    // Return an empty array on failure
    return [];
  }
}
