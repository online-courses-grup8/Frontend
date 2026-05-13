"use client";

import React from "react";
import CourseCard from "@/components/common/course/CourseCard";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/common/myCourse/EmptyState";
import { useMyCourses } from "@/hooks/useMyCourses";
import { CourseCardProps } from "@/types/course/CourseCardProps";

interface EnrolledCourseListProps {
  accessToken: string;
}

const EnrolledCourseList: React.FC<EnrolledCourseListProps> = ({
  accessToken,
}) => {
  const { courses, currentPage, totalPages, setCurrentPage, loading } =
    useMyCourses(accessToken);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-edpurple"></div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 md:grid-cols-2 xxs:grid-cols-1 gap-[30px] lg:gap-[20px]">
        {courses.map((course) => (
          <CourseCard key={course.slug} {...course} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
};

export default EnrolledCourseList;
