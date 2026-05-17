"use client";

import { useTeachers } from "@/hooks/useTeachers";
import HomeTeacherCard from "@/components/ui/teacher/HomeTeacherCard";
import TeacherCardSkeleton from "@/components/ui/teacher/TeacherCardSkeleton";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

const HomeInstructors = () => {
  const { teachers, loading } = useTeachers(4);

  return (
    <section className="bg-edoffwhite py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] overflow-hidden">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        {/* heading */}
        <div className="text-center mb-[46px] lg:mb-[36px] md:mb-[26px]">
          <h2 className="ed-section-sub-title before:content-['']">
            our INSTRUCTORS
          </h2>
          <h6 className="ed-section-title">our expert instructors</h6>
        </div>

        {/* instructor cards */}
        <div className="grid grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 xxs:grid-cols-1 gap-[30px] md:gap-[15px]">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <TeacherCardSkeleton key={i} />
              ))
            : teachers.map((teacher, index) => (
                <HomeTeacherCard key={index} {...teacher} />
              ))}
        </div>

        {/* vectors */}
        <div className="lg:hidden">
          <div className="pointer-events-none w-[434px] aspect-square rounded-full bg-edpurple/15 absolute -z-[1] top-0 left-[56px] -translate-y-[50%]"></div>
          <div className="pointer-events-none w-[694px] aspect-square rounded-full bg-edpurple/10 absolute -z-[1] bottom-0 right-[21px] translate-y-[50%]"></div>
          <Image
            src={getAssetPath("img", "admission-vector-2.svg")}
            alt="vector"
            width={100}
            height={100}
            className="absolute -z-[1] bottom-[154px] right-[58px] w-auto h-auto"
          />
          <Image
            src={getAssetPath("img", "instructor-vector.svg")}
            alt="vector"
            width={100}
            height={100}
            className="absolute -z-[1] top-[120px] left-0 w-auto h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeInstructors;
