"use client";

import CourseCard from "@/components/common/course/CourseCard";
import EmptyState from "@/components/common/myCourse/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { useMyCourses } from "@/hooks/useMyCourses";
import React from "react";

interface EnrolledCourseListProps {
  accessToken: string;
}

const EnrolledCourseList: React.FC<EnrolledCourseListProps> = ({
  accessToken,
}) => {
  const { courses, currentPage, totalPages, setCurrentPage, loading } =
    useMyCourses(accessToken, 2);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-edpurple"></div>
      </div>
    );
  }
  if (courses.length === 0) {
    return <EmptyState />;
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
