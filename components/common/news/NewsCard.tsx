import { NewsCardProps } from "@/types/news/NewsCardProps";
import Link from "next/link";

const NewsCard = ({
  image,
  date,
  title,
  authorName,
  authorRole,
  authorImg,
  link = "#",
}: NewsCardProps) => {
  return (
    /* 1. Parent needs h-full and flex-col to pass height down */
    <div className="flex flex-col h-full group">
      {/* Main Image Container */}
      <div className="rounded-[8px] overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full aspect-[450/294] object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* 2. Content Card - Added flex-grow and flex-col here */}
      <div className="bg-white mx-[20px] lg:mx-[15px] shadow-[0_4px_25px_rgba(0,0,0,0.06)] p-[25px] lg:p-[20px] rounded-[8px] -mt-[67px] relative z-10 flex flex-col flex-grow">
        <span className="inline-block mb-[10px] font-medium text-slate-500 uppercase tracking-wide text-sm">
          {date}
        </span>

        {/* 3. Title - Added line-clamp and flex-grow wrapper */}
        <div className="flex-grow">
          <h5>
            <Link
              href="/coming-soon"
              className="font-semibold text-[24px] lg:text-[22px] sm:text-[20px] leading-[142%] hover:text-purple-600 transition-colors block line-clamp-2"
            >
              {title}
            </Link>
          </h5>
        </div>

        {/* Footer / Author Section - This will now always sit at the bottom */}
        <div className="flex justify-between items-center border-t border-gray-200 pt-[30px] md:pt-[20px] mt-[33px] md:mt-[23px]">
          <div className="flex items-center gap-[10px]">
            <img
              src={authorImg}
              alt={authorName}
              className="w-[44px] aspect-square rounded-full object-cover"
            />
            <div>
              <h6 className="font-medium text-[16px] leading-[1.3] text-gray-900">
                {authorName}
              </h6>
              <span className="text-[14px] text-gray-500">{authorRole}</span>
            </div>
          </div>

          <Link
            href="/coming-soon"
            className="text-purple-600 text-[18px] hover:text-black transition-colors"
            aria-label="Read more"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
