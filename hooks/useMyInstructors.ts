"use client";
import { getMyInstructors } from "@/services/profile-service";
import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating user-specific instructors.
 *
 * @param {string} accessToken - The user's JWT access token.
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the instructor list, pagination state, and loading status.
 */
export const useMyInstructors = (
  accessToken: string,
  initialLimit: number = 6,
) => {
  const [teachers, setTeachers] = useState<TeacherCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) return;
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await getMyInstructors(
          accessToken,
          currentPage,
          initialLimit,
        );
        console.log("[useMyInstructors] Fetched instructors:", res);
        setTeachers(res.results);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.error("[useMyInstructors]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [accessToken, currentPage, initialLimit]);

  return { teachers, currentPage, totalPages, setCurrentPage, loading };
};
