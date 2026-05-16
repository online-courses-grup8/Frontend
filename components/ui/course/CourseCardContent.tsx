import { getAssetPath } from "@/lib/assets";
import { CourseCardContentProps } from "@/types/course/CourseCardContentProps";
import Link from "next/link";

const CourseCardContent = ({
  slug,
  level,
  price,
  title,
  students,
  lessons,
  curreny,
  isEnrolled,
}: CourseCardContentProps) => {
  const userGroupSvg = getAssetPath("icon", "user-group.svg");
  const lessonSvg = getAssetPath("icon", "lesson.svg");

  const renderTitle = () => {
    if (isEnrolled) {
      return (
        <span className="text-edblue hover:text-edpurple transition-all duration-300">
          {title}
        </span>
      );
    }
    return (
      <Link
        href={`/courses/${slug}`}
        className="text-edblue hover:text-edpurple transition-all duration-300"
      >
        {title}
      </Link>
    );
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <span className="inline-flex items-center justify-center border border-edgray/20 px-2.5 h-8 rounded-md font-medium text-edgray text-sm">
          {level}
        </span>
        <span className="text-edpurple font-semibold text-xl">
          {price !== undefined && curreny + price.toFixed(2)}
        </span>
      </div>

      <h5 className="font-semibold text-xl text-edblue mb-6">
        {renderTitle()}
      </h5>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 mb-6">
        <div className="flex items-center gap-2 text-sm text-edgray">
          <img src={userGroupSvg} alt="icon" />
          <span>{students} Students</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-edgray">
          <img src={lessonSvg} alt="icon" />
          <span>{lessons} Lessons</span>
        </div>
      </div>
    </>
  );
};

export default CourseCardContent;
