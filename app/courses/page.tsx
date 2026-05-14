"use client";

import Breadcrumb from "@/components/ui/Breadcrumb";
import CourseCard from "@/components/common/course/CourseCard";
import Pagination from "@/components/ui/Pagination";
import { useCourses } from "@/hooks/useCourses";
import CourseCardSkeleton from "@/components/common/course/CourseCardSkeleton";

const page = () => {
  const { courses, currentPage, totalPages, setCurrentPage, loading } =
    useCourses();

  return (
    <main>
      <Breadcrumb Label="Courses" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Unified Grid Container */}
          <div className="grid grid-cols-3 md:grid-cols-2 xxs:grid-cols-1 gap-[30px] lg:gap-[20px]">
            {loading
              ? // Render 6 Skeletons while loading
                [...Array(6)].map((_, i) => (
                  <CourseCardSkeleton key={`skeleton-${i}`} />
                ))
              : // Render actual courses once loaded
                courses.map((course) => (
                  <CourseCard key={course.slug} {...course} />
                ))}
          </div>

          {/* Hide pagination or show a skeleton version while loading to prevent jumps */}
          {!loading && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default page;
