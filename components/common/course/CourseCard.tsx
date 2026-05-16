"use client";

import { CourseCardProps } from "@/types/course/CourseCardProps";
import React, { useState } from "react";
import CourseCardImage from "../../ui/course/CourseCardImage";
import CourseCardContent from "../../ui/course/CourseCardContent";
import CourseCardFooter from "../../ui/course/CourseCardFooter";
import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";
import { useSession } from "next-auth/react";
import CurriculumModal from "./CurriculumModal";
import { useRouter } from "next/navigation";

type CourseProps = CourseCardProps | EnrolledCourseProps;

const CourseCard: React.FC<CourseProps> = (props) => {
  const { status } = useSession();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isLoggedIn = status === "authenticated";

  const hasPrice = "price" in props;
  const hasProgress = "progress" in props;
  const isEnrolled = isLoggedIn && hasProgress;

  const handleCardClick = (e: React.MouseEvent) => {
    if (isEnrolled) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Trigger refresh for client-side hooks
    window.dispatchEvent(new Event("refresh-courses"));
    // Trigger refresh for server-side components
    router.refresh();
  };

  return (
    <>
      <div 
        className={`ed-2-single-course mix personal-skill border border-[#e5e5e5] rounded-[10px] p-[20px] group transition-all duration-300 ${isEnrolled ? "cursor-pointer hover:border-edpurple hover:shadow-lg" : ""}`}
        onClick={handleCardClick}
      >
        {/* 1. Top Section: Image & Badge */}
        <CourseCardImage imageName={props.imageName} duration={props.duration} />

        {/* 2. Middle Section: Title, Price, & Stats */}
        <CourseCardContent
          slug={props.slug}
          level={props.level}
          price={hasPrice ? props.price : undefined}
          title={props.title}
          students={props.students}
          lessons={props.lessons}
          curreny={hasPrice ? props.currency : undefined}
          isEnrolled={isEnrolled}
        />

        {/* 3. Bottom Section: Author & Rating */}
        <CourseCardFooter
          authorName={props.authorName}
          authorImageName={props.authorImageName}
          authorSlug={props.authorSlug}
          rating={props.rating}
          progress={hasProgress ? props.progress : undefined}
        />
      </div>

      <CurriculumModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={props.title}
        slug={props.slug}
      />
    </>
  );
};

export default CourseCard;
