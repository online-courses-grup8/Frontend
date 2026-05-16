"use client";

import { mapCurriculumApiResponseToData } from "@/lib/mappers/CurriculumMapper";
import { getCourseCurriculum } from "@/services/my-courses-service";
import { CurriculumData } from "@/types/CourseDetails/CurriculumTab";
import { useSession } from "next-auth/react";
import React, { useEffect, useState, useCallback } from "react";
import CurriculumTab from "../courseDetails/CourseDetailsTab/CurriculumTab";

interface CurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  slug: string;
}

const CurriculumModal: React.FC<CurriculumModalProps> = ({
  isOpen,
  onClose,
  title,
  slug,
}) => {
  const { data: session } = useSession();
  const [curriculumData, setCurriculumData] = useState<CurriculumData | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    if (!slug || !session?.user?.accessToken) return;

    setLoading(true);
    try {
      const response = await getCourseCurriculum(
        session.user.accessToken,
        slug
      );
      if (response && response.payload) {
        const mappedData = mapCurriculumApiResponseToData(response.payload);
        setCurriculumData(mappedData);
      }
    } catch (error) {
      console.error("Failed to fetch curriculum:", error);
    } finally {
      setLoading(false);
    }
  }, [slug, session]);

  useEffect(() => {
    if (isOpen) {
      fetchData();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setCurriculumData(null);
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, slug, session]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-[900px] max-h-[85vh] rounded-[20px] shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div>
            <h3 className="text-2xl font-bold text-edblue">
              {title || "Course Curriculum"}
            </h3>
            <p className="text-sm text-edgray mt-1">Lessons</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-edgray hover:bg-edpurple hover:text-white transition-all duration-200"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-8 pt-0 min-h-[300px] flex flex-col">
          {loading && !curriculumData ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-edpurple"></div>
              <p className="text-edgray animate-pulse font-medium">
                Loading curriculum...
              </p>
            </div>
          ) : curriculumData ? (
            <CurriculumTab 
              data={curriculumData} 
              activeTab="curriculum" 
              courseSlug={slug}
              onRefresh={fetchData}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
              <i className="fa-solid fa-circle-exclamation text-4xl text-gray-200 mb-4"></i>
              <p className="text-edgray">
                No curriculum data available for this course.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end">
          <button onClick={onClose} className="ed-btn !h-[45px] !px-8 text-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CurriculumModal;
