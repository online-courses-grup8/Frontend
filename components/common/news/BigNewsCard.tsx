import { getAssetPath } from "@/lib/assets";
import { NewsCardProps } from "@/types/news/NewsCardProps";
import Image from "next/image";
import Link from "next/link";

const parseDate = (dateStr: string) => {
  if (!dateStr) return { day: "10", month: "June" };
  const parts = dateStr.replace(",", "").split(" ");
  if (parts.length >= 2) {
    const month = parts[0];
    const day = parts[1];
    return { day, month };
  }
  return { day: "10", month: "June" };
};

const BigNewsCard = ({
  image,
  date,
  title,
  authorName,
  link = "#",
  className = "",
}: NewsCardProps) => {
  const { day, month } = parseDate(date);

  return (
    <div
      className={`rounded-[20px] bg-edoffwhite overflow-hidden ${className}`}
    >
      {/* img */}
      <div className="relative">
        <Image
          src={image}
          alt="blog cover"
          width={570}
          height={290}
          className="w-full aspect-[570/290] object-cover"
        />
        {/* date */}
        <div className="absolute top-[30px] left-[30px] bg-[#ECF0F5] rounded-[10px] font-medium text-[14px] text-black inline-block uppercase overflow-hidden text-center">
          <span className="bg-edpurple text-white block py-[3px] rounded-[10px]">
            {day}
          </span>
          <span className="px-[11px] py-[2px] block">{month}</span>
        </div>
      </div>

      {/* txt */}
      <div className="px-[30px] xxs:px-[20px] py-[22px] pt-[27px]">
        {/* infos */}
        <div className="flex items-center gap-[16px] mb-[9px]">
          {/* single info */}
          <div className="flex items-center gap-[10px] font-medium text-[12px] text-edgray">
            <span>
              <Image
                src={getAssetPath("img", "icon/user-filled-purple.svg")}
                alt="icon"
                width={14}
                height={14}
              />
            </span>
            <span>By {authorName}</span>
          </div>

          {/* single info */}
          <div className="flex items-center gap-[10px] font-medium text-[12px] text-edgray">
            <span>
              <Image
                src={getAssetPath("img", "icon/comment.svg")}
                alt="icon"
                width={14}
                height={14}
              />
            </span>
            <span>2 Comments</span>
          </div>
        </div>
        <h5 className="font-medium text-[20px]">
          <Link href={link} className="hover:text-edpurple transition-colors">
            {title}
          </Link>
        </h5>
      </div>
    </div>
  );
};

export default BigNewsCard;
