import { StarRating } from "@/components/ui/StarRating";
import { getAssetPath } from "@/lib/assets";
import { CourseMetaProps } from "@/types/CourseDetails/CourseOverview";
import Image from "next/image";

export default async function CourseMeta({
  instructor,
  category,
  rating,
}: CourseMetaProps) {
  const InstructImgSrc = getAssetPath("img", instructor.image);
  return (
    <div className="border-b border-[#E5E5E5] pb-[25px] flex xs:flex-wrap items-center gap-[60px] lg:gap-[40px] xs:gap-[20px] mb-[34px]">
      {/* Instructor */}
      <div className="flex items-center gap-[10px] border-l border-[#CDCDCD] first:border-none pl-[10px] first:pl-0">
        <Image
          src={InstructImgSrc}
          alt={instructor.name}
          className="w-[52px] aspect-square rounded-full object-cover"
          width={52}
          height={52}
        />
        <div>
          <h6 className="font-medium text-edblue leading-[1.2]">
            {instructor.name}
          </h6>
          <span className="font-medium text-[14px] text-edgray leading-[1]">
            {instructor.role}
          </span>
        </div>
      </div>

      {/* Category */}
      <div className="flex items-center gap-[10px] border-l border-[#CDCDCD] first:border-none pl-[10px] first:pl-0">
        <div>
          <h6 className="font-medium text-edblue leading-[1.2]">Categories</h6>
          <span className="font-medium text-[14px] text-edgray leading-[1]">
            {category}
          </span>
        </div>
      </div>

      {/* Rating */}
      <StarRating rating={rating} isInteractive={false} />
    </div>
  );
}
