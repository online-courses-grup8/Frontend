"use client";

import EmptyState from "@/components/common/myCourse/EmptyState";
import { useTeachers } from "@/hooks/useTeachers";
import { useMyInstructors } from "@/hooks/useMyInstructors";
import HomeTeacherCard from "@/components/ui/teacher/HomeTeacherCard";
import TeacherCardSkeleton from "@/components/ui/teacher/TeacherCardSkeleton";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

interface HomeInstructorsProps {
  accessToken?: string;
  isMyInstructors?: boolean;
}

const HomeInstructors = ({
  accessToken,
  isMyInstructors = false,
}: HomeInstructorsProps) => {
  const { teachers: standardTeachers, loading: loadingStandard } = useTeachers(4);
  const { teachers: myTeachers, loading: loadingMyInstructors } = useMyInstructors(
    accessToken || "",
    4
  );

  const teachers = isMyInstructors && accessToken ? myTeachers : standardTeachers;
  const loading = isMyInstructors && accessToken ? loadingMyInstructors : loadingStandard;


  return (
    <section className="bg-edoffwhite py-[120px] xl:py-[80px] md:py-[60px] relative z-[1] overflow-hidden">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        {/* heading */}
        <div className="text-center mb-[46px] lg:mb-[36px] md:mb-[26px]">
          <h2 className="ed-section-sub-title before:content-['']">
            {isMyInstructors ? "My Instructors" : "our INSTRUCTORS"}
          </h2>
          <h6 className="ed-section-title">
            {isMyInstructors ? "My Instructors" : "our expert instructors"}
          </h6>
        </div>

        {/* instructor cards */}
        <div className="grid grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 xxs:grid-cols-1 gap-[30px] md:gap-[15px]">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
              <TeacherCardSkeleton key={i} />
            ))
            : teachers.length === 0
              ? (
                <div className="col-span-4">
                  <EmptyState
                    icon="fa-user-tie"
                    title={isMyInstructors ? "No instructors yet" : "No instructors available"}
                    description={
                      isMyInstructors
                        ? "You don't have any instructors assigned yet. Browse our courses and connect with expert teachers!"
                        : "No instructors are available at the moment. Check back later!"
                    }
                    linkHref="/teachers"
                    linkLabel="Explore Instructors"
                  />
                </div>
              )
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
