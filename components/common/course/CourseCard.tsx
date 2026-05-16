import { CourseCardProps } from "@/types/course/CourseCardProps";
import React from "react";
import CourseCardImage from "../../ui/course/CourseCardImage";
import CourseCardContent from "../../ui/course/CourseCardContent";
import CourseCardFooter from "../../ui/course/CourseCardFooter";
import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";
type CourseProps = CourseCardProps | EnrolledCourseProps;
const CourseCard: React.FC<CourseProps> = (props) => {
  const hasPrice = "price" in props;
  const hasProgress = "progress" in props;

  return (
    <div className="ed-2-single-course mix personal-skill border border-[#e5e5e5] rounded-[10px] p-[20px] group">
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
  );
};

export default CourseCard;
