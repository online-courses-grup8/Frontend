import { CourseCardProps } from "@/types/course/CourseCardProps";
import React from "react";
import CourseCardImage from "../../ui/course/CourseCardImage";
import CourseCardContent from "../../ui/course/CourseCardContent";
import CourseCardFooter from "../../ui/course/CourseCardFooter";

const CourseCard: React.FC<CourseCardProps> = (props) => {
  return (
    <div className="ed-2-single-course mix personal-skill border border-[#e5e5e5] rounded-[10px] p-[20px] group">
      {/* 1. Top Section: Image & Badge */}
      <CourseCardImage
        imageName={props.imageName}
        duration={props.duration}
        iconName="clock.svg"
      />

      {/* 2. Middle Section: Title, Price, & Stats */}
      <CourseCardContent
        level={props.level}
        price={props.price}
        title={props.title}
        students={props.students}
        lessons={props.lessons}
        curreny={props.currency}
      />

      {/* 3. Bottom Section: Author & Rating */}
      <CourseCardFooter
        authorName={props.authorName}
        authorImageName={props.authorImageName}
        rating={props.rating}
      />
    </div>
  );
};

export default CourseCard;
