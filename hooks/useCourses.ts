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

export const useCourses = (
  initialLimit: number = 6,
  categorySlug?: string,
  searchQuery?: string,
) => {
  const [courses, setCourses] = useState<CourseCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [prevCategory, setPrevCategory] = useState<string | undefined>(categorySlug);
  const [prevSearch, setPrevSearch] = useState<string | undefined>(searchQuery);

  // Derived state pattern: Reset page to 1 when category or search changes
  if (categorySlug !== prevCategory || searchQuery !== prevSearch) {
    setPrevCategory(categorySlug);
    setPrevSearch(searchQuery);
    setCurrentPage(1);
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // If searching, fetch a larger limit (100) to allow robust client-side filtering
        const fetchLimit = searchQuery ? 100 : initialLimit;
        const fetchPage = searchQuery ? 1 : currentPage;

        const res = await fetchCourses(fetchPage, fetchLimit, categorySlug);
        console.log(
          "[useCourses] Fetched courses for client-side filtering:",
          res,
          "for category:",
          categorySlug
        );

        let filteredResults = res.results;
        if (searchQuery) {
          const q = searchQuery.toLowerCase().trim();
          filteredResults = res.results.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              (c.categoryName && c.categoryName.toLowerCase().includes(q))
          );
        }

        // Paginate the filtered results on the client side
        const totalItems = filteredResults.length;
        const calculatedTotalPages = Math.ceil(totalItems / initialLimit);
        const startIndex = (currentPage - 1) * initialLimit;
        const paginatedResults = filteredResults.slice(startIndex, startIndex + initialLimit);

        setCourses(paginatedResults);
        setTotalPages(calculatedTotalPages || 1);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit, categorySlug, searchQuery]);

  return { courses, currentPage, totalPages, setCurrentPage, loading };
};
