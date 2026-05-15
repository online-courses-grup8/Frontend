import { TicketProps } from "@/types/event/Ticket";
import Link from "next/link";
import DownloadTicketButton from "./DownloadTicketButton";

const TicketCard = (ticket: TicketProps) => {
  return (
    <div className="bg-white flex lg:flex-col items-start gap-x-[20px] gap-y-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-[20px] p-[30px] xxs:p-[20px] h-full">
      {/* Date Badge */}
      <div className="bg-edyellow rounded-[10px] font-medium text-[16px] text-black inline-block uppercase overflow-hidden text-center shrink-0">
        <span className="bg-edpurple text-white text-[20px] block py-[7px] px-[30px] rounded-[10px]">
          {ticket.year}
        </span>
        <span className="px-[15px] p-[10px] block leading-[1.44] font-semibold">
          {ticket.day} <span className="block">{ticket.month}</span>
        </span>
      </div>

      {/* Text Content */}
      <div className="flex-1 w-full">
        <h5 className="font-semibold text-[20px] mb-[7px]">
          <Link
            href={`/events/${ticket.slug}`}
            className="hover:text-edpurple transition-colors"
          >
            {ticket.title}
          </Link>
        </h5>
        <h6 className="text-edpurple font-medium mb-2">{ticket.timeRange}</h6>
        <div className="flex items-center gap-2 text-edgray text-sm mb-4">
          <i className="fa-solid fa-location-dot"></i>
          <span>{ticket.location}</span>
        </div>

        <div className="border-t border-[#002147]/20 pt-[17px] mt-[10px] flex justify-between items-center">
          <Link
            href={`/events/${ticket.slug}`}
            className="text-edpurple font-semibold hover:underline text-sm"
          >
            Event Details
          </Link>
          <DownloadTicketButton ticket={ticket} />
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
