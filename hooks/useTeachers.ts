"use client";
import { adaptRawDataResponse } from "@/lib/AdaptRawDataResponse";
import { fetchTeachers } from "@/services/teacher-service";
import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating teachers.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the teacher list, pagination state, and loading status.
 */
export const useTeachers = (initialLimit: number = 6) => {
  const [teachers, setTeachers] = useState<TeacherCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchTeachers(currentPage, initialLimit);
        // Using the same adaptation logic as courses if available
        const data = adaptRawDataResponse(res, currentPage);
        setTeachers(res.results); // Use results from fetchTeachers because they are already mapped
        setTotalPages(res.totalPages || data.totalPages);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { teachers, currentPage, totalPages, setCurrentPage, loading };
};
