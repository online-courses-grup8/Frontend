"use client";
import { getRecommendedCourses } from "@/services/profile-service";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating recommended courses.
 *
 * @param {string} accessToken - The user's JWT access token.
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the course list, pagination state, and loading status.
 */
export const useRecommendedCourses = (
  accessToken: string,
  initialLimit: number = 6,
) => {
  const [courses, setCourses] = useState<CourseCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await getRecommendedCourses(
          accessToken,
          currentPage,
          initialLimit,
        );
        console.log("[useRecommendedCourses] Fetched courses:", res);
        setCourses(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useRecommendedCourses]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [accessToken, currentPage, initialLimit]);

  return { courses, currentPage, totalPages, setCurrentPage, loading };
};
