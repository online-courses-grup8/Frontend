import { EventCardProps } from "@/types/event/EventCard";
import Link from "next/link";

const EventCard = (event: EventCardProps) => {
  return (
    <div className="bg-white flex lg:flex-col items-start gap-x-[20px] gap-y-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-[20px] p-[30px] xxs:p-[20px]">
      {/* Date Badge */}
      <div className="bg-edyellow rounded-[10px] font-medium text-[16px] text-black inline-block uppercase overflow-hidden text-center shrink-0">
        <span className="bg-edpurple text-white text-[20px] block py-[7px] px-[30px] rounded-[10px]">
          {event.year}
        </span>
        <span className="px-[15px] p-[10px] block leading-[1.44] font-semibold">
          {event.day} <span className="block">{event.month}</span>
        </span>
      </div>

      {/* Text Content */}
      <div>
        <h5 className="font-semibold text-[20px] mb-[7px]">
          <Link
            href={`/events/${event.slug}`}
            className="hover:text-edpurple transition-colors"
          >
            {event.title}
          </Link>
        </h5>
        <h6 className="text-edpurple font-medium">{event.timeRange}</h6>
        <p className="border-t border-[#002147]/20 pt-[17px] mt-[10px] line-clamp-2">
          {event.description}
        </p>
      </div>
    </div>
  );
};

export default EventCard;
