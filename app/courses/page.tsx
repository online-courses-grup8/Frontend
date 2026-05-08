"use client";

import Breadcrumb from "@/components/ui/Breadcrumb";
import CourseCard from "@/components/common/course/CourseCard";
import Pagination from "@/components/ui/Pagination";
import { useCourses } from "@/hooks/useCourses";

const page = () => {
  const initialLimitEnv: number = Number(
    process.env.NEXT_PUBLIC_COURSE_PAGE_LIMIT,
  );
  const { courses, currentPage, totalPages, setCurrentPage, loading } =
    useCourses(initialLimitEnv);

  return (
    <main>
      <Breadcrumb Label="Courses" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <div className="grid grid-cols-3 md:grid-cols-2 xxs:grid-cols-1 gap-[30px] lg:gap-[20px]">
            {courses.map((data, index) => (
              <CourseCard key={index} {...data} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </main>
  );
};

export default page;
