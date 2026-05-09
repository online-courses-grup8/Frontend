"use client";

import Breadcrumb from "@/components/ui/Breadcrumb";
import TeacherCard from "@/components/ui/teacher/TeacherCard";
import Pagination from "@/components/ui/Pagination";
import { useTeachers } from "@/hooks/useTeachers";
import TeacherCardSkeleton from "@/components/ui/teacher/TeacherCardSkeleton";

const page = () => {
  const initialLimitEnv: number = Number(6);
  const { teachers, currentPage, totalPages, setCurrentPage, loading } =
    useTeachers(initialLimitEnv);

  return (
    <main>
      <Breadcrumb Label="Our Teacher" />

      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <section className="relative z-[1]">
          <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
            <div className="grid grid-cols-3 sm:grid-cols-2 xxs:grid-cols-1 gap-[30px] lg:gap-[20px]">
              {loading
                ? Array.from({ length: initialLimitEnv }).map((_, i) => (
                    <TeacherCardSkeleton key={i} />
                  ))
                : teachers.map((teacher, index) => (
                    <TeacherCard key={index} {...teacher} />
                  ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </section>
      </div>
    </main>
  );
};

export default page;
