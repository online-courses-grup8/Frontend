"use client";
import { getEnrolledCourses } from "@/services/my-courses-service";
import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating enrolled courses.
 *
 * @param {string} accessToken - The user's JWT access token.
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the course list, pagination state, and loading status.
 */

export const useMyCourses = (accessToken: string, initialLimit: number = 6) => {
  const [courses, setCourses] = useState<EnrolledCourseProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const res = await getEnrolledCourses(
        accessToken,
        currentPage,
        initialLimit,
      );
      setCourses(res.results);
      setTotalPages(res.totalPages);
    } catch (error) {
      console.error("[useMyCourses]", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [accessToken, currentPage, initialLimit]);

  useEffect(() => {
    const handleRefresh = () => {
      console.log("[useMyCourses] Refresh event received, reloading data...");
      loadData();
    };
    window.addEventListener("refresh-courses", handleRefresh);
    return () => window.removeEventListener("refresh-courses", handleRefresh);
  }, [accessToken, currentPage, initialLimit]);

  return { courses, currentPage, totalPages, setCurrentPage, loading, refresh: loadData };
};
