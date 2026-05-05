"use client";
import { adaptRawDataResponse } from "@/lib/AdaptRawDataResponse";
import { fetchCourses } from "@/services/course-service";
import { CourseCardProps } from "@/types/course/CourseCardProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating courses.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the course list, pagination state, and loading status.
 */

export const useCourses = (initialLimit: number = 6) => {
  const [courses, setCourses] = useState<CourseCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchCourses(currentPage, initialLimit);
        const data = adaptRawDataResponse(res);
        setCourses(data.results);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { courses, currentPage, totalPages, setCurrentPage, loading };
};
