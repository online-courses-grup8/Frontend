import { UpcomingEventProps } from "@/types/event/EventCard";
import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";

const HomeEventCard = (event: UpcomingEventProps) => {
  // Resolve event cover image (uses fallback if null/empty)
  const imageUrl = event.image
    ? getAssetPath("img", event.image)
    : getAssetPath("img", "event-2.jpg");

  // Resolve category name (handles string, object, or null categories)
  const categoryName = typeof event.category === "string"
    ? event.category
    : event.category?.name || "Programming";

  return (
    <div className="bg-edoffwhite rounded-[20px] p-[30px] sm:p-[20px] flex lg:flex-col sm:flex-row xs:flex-col items-center lg:items-start sm:items-center xs:items-start gap-[30px] sm:gap-[20px]">
      {/* img */}
      <div className="relative shrink-0">
        <Image
          src={imageUrl}
          alt={event.title || "event cover"}
          width={215}
          height={203}
          className="max-w-[215px] aspect-[215/203] object-cover rounded-[10px] w-[215px] h-[203px]"
          priority
        />
        {/* category */}
        <span className="absolute w-max max-w-full bottom-0 left-[50%] -translate-x-[50%] inline-flex items-center gap-[8px] bg-edyellow px-[12px] h-[35px] text-edblue font-medium text-[14px] rounded-tr-[8px] rounded-tl-[8px]">
          <span className="icon shrink-0">
            <Image
              src={getAssetPath("icon", "convoc-cap.svg")}
              alt="category icon"
              width={16}
              height={16}
            />
          </span>
          <span>{categoryName}</span>
        </span>
      </div>

      {/* text */}
      <div className="w-full">
        <div className="flex items-center gap-[10px] font-medium text-[#808080] mb-[6px]">
          <span className="icon shrink-0">
            <Image
              src={getAssetPath("icon", "clock-fill-yellow.svg")}
              alt="clock icon"
              width={16}
              height={16}
            />
          </span>
          <span>{event.timeRange}</span>
        </div>
        <h5 className="font-semibold text-[20px] text-edblue mb-[4px]">
          <Link
            href={`/events/${event.slug}`}
            className="hover:text-edpurple transition-colors"
          >
            {event.title}
          </Link>
        </h5>
        <p className="text-edgray mb-[15px] line-clamp-2">
          {event.description}
        </p>
        <Link
          href={`/events/${event.slug}`}
          className="font-medium text-edpurple flex items-center gap-[10px] hover:text-black transition-colors"
        >
          Read More{" "}
          <span className="icon">
            <i className="fa-solid fa-arrow-right-long"></i>
          </span>
        </Link>
      </div>
    </div>
  );
};

export default HomeEventCard;
