"use client";
import { getAssetPath } from "@/lib/assets";
import { fetchFaqs, fetchAllFaqs } from "@/services/faq-service";
import { FaqProps } from "@/types/faq/FaqProps";
import { useState, useEffect } from "react";

/**
 * A custom hook for fetching FAQs.
 *
 * @param {number} initialLimit - The number of items to fetch per page (defaults to 10).
 *                                Set to 0 to fetch all FAQs without pagination.
 * @returns {Object} An object containing the FAQ list, pagination state, and loading status.
 */
export const useFaq = (initialLimit: number = 10) => {
  const [faqs, setFaqs] = useState<FaqProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const faqImg = getAssetPath("img", "faq-img.jpg");
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        if (initialLimit === 0) {
          // Fetch all without pagination
          const res = await fetchAllFaqs();
          setFaqs(res);
          setTotalPages(1);
        } else {
          // Fetch with pagination
          const res = await fetchFaqs(currentPage, initialLimit);
          setFaqs(res.results);
          setTotalPages(res.totalPages || 1);
        }
      } catch (error) {
        console.error("[useFaq]", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, initialLimit]);

  return { faqs, currentPage, totalPages, setCurrentPage, loading, faqImg };
};
