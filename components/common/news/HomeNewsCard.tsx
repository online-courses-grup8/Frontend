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

const HomeNewsCard = ({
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
      className={`flex xxs:flex-col gap-x-[25px] gap-y-[15px] items-center xxs:items-start border-b border-[#E5E5E5] last:border-0 pb-[26px] last:pb-0 ${className}`}
    >
      {/* img */}
      <div className="shrink-0 rounded-[10px] overflow-hidden">
        <Image
          src={image}
          alt="blog cover"
          width={142}
          height={153}
          className="w-[142px] aspect-[142/153] object-cover"
        />
      </div>

      {/* txt */}
      <div>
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
        <h5 className="font-medium text-[20px] mb-[17px]">
          <Link
            href={link}
            className="hover:text-edpurple transition-colors line-clamp-2"
          >
            {title}
          </Link>
        </h5>

        {/* date */}
        <div className="bg-[#ECF0F5] rounded-[10px] font-medium text-[14px] text-black inline-block uppercase overflow-hidden text-center">
          <span className="bg-edpurple text-white block py-[3px] px-[12px] rounded-[10px]">
            {day}
          </span>
          <span className="px-[11px] py-[2px] block">{month}</span>
        </div>
      </div>
    </div>
  );
};

export default HomeNewsCard;
