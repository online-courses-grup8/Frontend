"use client";
import { adaptRawDataResponse } from "@/lib/AdaptRawDataResponse";
import { fetchNews } from "@/services/news-service";
import { NewsCardProps } from "@/types/news/NewsCardProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching and paginating news.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 6).
 * @returns {Object} An object containing the news list, pagination state, and loading status.
 */
export const useNews = (initialLimit: number = 6) => {
  const [news, setNews] = useState<NewsCardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchNews(currentPage, initialLimit);
        // Using adaptRawDataResponse for consistency with other hooks
        const data = adaptRawDataResponse(res, currentPage);
        
        setNews(res.results);
        setTotalPages(res.totalPages || data.totalPages);
      } catch (error) {
        console.error("[useNews]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { news, currentPage, totalPages, setCurrentPage, loading };
};
