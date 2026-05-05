import { getAssetPath } from "@/lib/assets";
import { CourseCardImageProps } from "@/types/course/CourseCardImageProps";
import Image from "next/image";

const CourseCardImage = ({
  duration,
  imageName,
  iconName,
}: CourseCardImageProps) => {
  const imageSrc = getAssetPath("img", imageName);
  const iconSrc = getAssetPath("icon", iconName);
  const clockSvg = getAssetPath("icon", "clock.svg");
  return (
    <div className="group relative mb-[24px] overflow-hidden rounded-[10px]">
      {/* Course Image Wrapper */}
      <div className="relative aspect-[330/223] w-full overflow-hidden">
        <Image
          src={imageSrc || "/images/placeholder.png"}
          alt={"image"}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
      </div>

      {/* Floating Badge */}
      <span className="absolute left-[16px] top-[16px] flex h-[33px] items-center gap-[8px] rounded-[6px] bg-edyellow px-[10px]">
        <span className="icon relative h-4 w-4">
          <Image src={clockSvg} alt="clock icon" fill />
        </span>
        <span className="txt text-sm font-medium">{duration}</span>
      </span>
    </div>
  );
};

export default CourseCardImage;
