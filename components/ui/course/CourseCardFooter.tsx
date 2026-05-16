import ProgressBar from "@/components/common/myCourse/ProgressBar";
import { getAssetPath } from "@/lib/assets";
import { CourseFooterProps } from "@/types/course/CourseCardFooterProps";
import Link from "next/link";
import { StarRating } from "../StarRating";

const CourseCardFooter = ({
  authorName,
  authorImageName,
  authorSlug,
  rating,
  progress,
}: CourseFooterProps) => {
  const authorImgSrc = getAssetPath("img", authorImageName);

  return (
    <>
      <div className="flex flex-nowrap gap-x-5 gap-y-4 justify-between items-center border-t border-edgray/20 pt-6 mt-6">
        {/* Course Author */}
        <div className="flex items-center gap-2">
          <img
            src={authorImgSrc}
            alt={authorName}
            className="w-8.5 aspect-square object-cover rounded-full"
          />
          <Link
            href={`/teachers/${authorSlug}`}
            className="text-edblue hover:text-edpurple transition-colors font-medium"
            onClick={(e) => e.stopPropagation()}
          >
            {authorName}
          </Link>
        </div>

        {/* Course Rating */}
        <StarRating rating={rating} />
      </div>
      {progress !== undefined && <ProgressBar value={progress} />}
    </>
  );
};

export default CourseCardFooter;
