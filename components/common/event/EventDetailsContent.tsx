"use client";
import { useTickets } from "@/hooks/useTickets";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
} from "./EventDetailsIcons";

import { EventDetailsContentProps } from "@/types/eventDetails/EventDetailsContent";

export default function EventDetailsContent({
  event,
}: EventDetailsContentProps) {
  const { registerTicket, isRegistering } = useTickets();
  const requirements = event.requirements?.split("\n");
  console.log(event.requirementsList, "COntect");
  return (
    <article className="flex-1 min-w-0">
      {/* Hero image */}
      <div className="relative rounded-xl overflow-hidden mb-8">
        <Image
          src={event.image || "/img/event-details-img.jpg"}
          alt={event.title}
          width={860}
          height={480}
          className="w-full object-cover rounded-xl"
          priority
        />
        {event.hallNumber && (
          <span className="absolute top-5 left-5 bg-violet-700 text-white text-sm font-semibold px-3 py-1.5 rounded-lg">
            Hall No: {event.hallNumber}
          </span>
        )}
      </div>

      {/* Date & time badges */}
      <div className="flex flex-wrap gap-3 mb-7">
        <span className="inline-flex items-center gap-2 bg-violet-700 text-white text-sm font-semibold px-3 py-2 rounded-lg">
          <CalendarIcon />
          {event.day} {event.month}, {event.year}
        </span>
        <span className="inline-flex items-center gap-2 border border-violet-700 text-violet-700 text-sm font-semibold px-3 py-2 rounded-lg">
          <ClockIcon />
          {event.timeRange}
        </span>
      </div>

      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mt-7 mb-3 leading-snug">
        {event.title}
      </h2>

      <div
        className="text-slate-500 text-base leading-relaxed mb-6"
        dangerouslySetInnerHTML={{ __html: event.description }}
      />

      {/* Requirements */}
      <h3 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-3">
        Requirements for the event
      </h3>
      <p className="font-light text-[16px] text-etGray mb-[21px]">
        {requirements ? requirements[0] : ""}
      </p>
      <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-8 gap-y-2.5 mb-10">
        {event.requirementsList.map((req, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-slate-600 text-sm font-medium"
          >
            <span className="mt-0.5 shrink-0">
              <CheckIcon />
            </span>
            {req}
          </li>
        ))}
      </ul>

      {/* Secondary images */}
      <div className="grid grid-cols-2 xs:grid-cols-1 gap-7 mb-10">
        {event.image2 && (
          <Image
            src={event.image2}
            alt="Event detail 2"
            width={420}
            height={306}
            className="w-full max-h-[306px] object-cover rounded-xl"
          />
        )}
        {event.image3 && (
          <Image
            src={event.image3}
            alt="Event detail 3"
            width={420}
            height={306}
            className="w-full max-h-[306px] object-cover rounded-xl"
          />
        )}
      </div>
      <p className="font-light text-[16px] text-etGray mb-[21px]">
        {requirements ? requirements[1] : ""}
      </p>
      {/* Actions */}
      <div className="border-t border-slate-200 pt-6 flex items-center flex-wrap gap-5">
        <button
          onClick={() => registerTicket(event.id ?? undefined)}
          disabled={isRegistering}
          className="inline-flex items-center gap-2.5 h-14 rounded-xl bg-edpurple hover:bg-slate-800 transition-colors px-6 text-[17px] font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRegistering ? "Registering..." : "Register Yourself"}{" "}
          <ArrowRightIcon />
        </button>

        {event.phone && (
          <div className="flex items-center gap-3">
            <span className="icon bg-edpurple w-[50px] text-[18px] aspect-square rounded-full outline-[2px] outline outline-white -outline-offset-[3px] flex items-center justify-center text-white">
              <i className="fa-solid fa-phone-volume"></i>
            </span>
            <span>
              <span className="block text-[14px] mb-[2px] font-semibold">
                Call Us Now
              </span>
              <Link
                href={`tel:${event.phone}`}
                className="text-lg font-semibold text-slate-800 hover:text-edpurple-700 transition-colors"
              >
                {event.phone}
              </Link>
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
