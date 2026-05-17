"use client";
import { fetchCourses } from "@/services/course-service";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { useEffect, useState } from "react";

/**
 * A custom hook for fetching and paginating courses.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the course list, pagination state, and loading status.
 */

export const useCourses = (initialLimit: number = 6, categorySlug?: string) => {
  const [courses, setCourses] = useState<CourseCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [prevCategory, setPrevCategory] = useState<string | undefined>(categorySlug);

  // Derived state pattern: Reset page to 1 when category changes
  if (categorySlug !== prevCategory) {
    setPrevCategory(categorySlug);
    setCurrentPage(1);
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchCourses(currentPage, initialLimit, categorySlug);
        console.log("[useCourses] Fetched courses:", res, "for category:", categorySlug);
        setCourses(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit, categorySlug]);

  return { courses, currentPage, totalPages, setCurrentPage, loading };
};
