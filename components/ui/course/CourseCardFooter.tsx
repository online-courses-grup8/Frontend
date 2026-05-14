import { CourseFooterProps } from "@/types/course/CourseCardFooterProps";
import React from "react";
import { StarRating } from "../StarRating";
import { getAssetPath } from "@/lib/assets";

const CourseCardFooter = ({
  authorName,
  authorImageName,
  rating,
}: CourseFooterProps) => {
  const authorImgSrc = getAssetPath("img", authorImageName);

  return (
    <div className="flex flex-nowrap gap-x-5 gap-y-4 justify-between items-center border-t border-edgray/20 pt-6 mt-6">
      {/* Course Author */}
      <div className="flex items-center gap-2">
        <img
          src={authorImgSrc}
          alt={authorName}
          className="w-8.5 aspect-square object-cover rounded-full"
        />
        <a
          href="#"
          className="text-edblue hover:text-edpurple transition-colors font-medium"
        >
          {authorName}
        </a>
      </div>

      {/* Course Rating */}
      <StarRating rating={rating} />
    </div>
  );
};

export default CourseCardFooter;
