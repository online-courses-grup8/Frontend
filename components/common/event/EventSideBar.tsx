import React from "react";
import Link from "next/link";
import SocialShare from "@/components/ui/SocialShare";
import { getAssetPath } from "@/lib/assets";
import { EventSidebarProps } from "@/types/eventDetails/EventSidebar";
import EventInfoList from "./EventInfoList";

const EventSideBar = ({ event }: EventSidebarProps) => {
  const eventDetails = [
    {
      label: "Start Date",
      value: `${event.month} ${event.day}, ${event.year}`,
      icon: getAssetPath("icon", "calender-purple.svg"),
    },
    {
      label: "Duration",
      value: event.timeRange,
      icon: getAssetPath("icon", "clock-purple.svg"),
    },
    {
      label: "Location",
      value: event.location,
      icon: getAssetPath("icon", "location-dot.svg"),
    },
    {
      label: "Phone",
      value: event.phone || "N/A",
      icon: getAssetPath("icon", "phone-volume.svg"),
    },
    {
      label: "Email",
      value: event.email || "N/A",
      icon: getAssetPath("icon", "mail-purple.svg"),
    },
    {
      label: "Language",
      value: event.language,
      icon: getAssetPath("icon", "globe.svg"),
    },
  ];

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/events/${event.slug}`;
  const shareText = encodeURIComponent(`Check out this event: ${event.title}`);

  const socialData = [
    {
      icon: "fa-facebook-f",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      icon: "fa-twitter",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`,
    },
    {
      icon: "fa-linkedin-in",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
  ];

  // Dynamic Google Map URL based on coordinates or location name

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapQuery =
    event.latitude && event.longitude
      ? `${event.latitude},${event.longitude}`
      : encodeURIComponent(event.location || "İzmir");

  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${mapQuery}`;
  return (
    <aside className="right max-w-full w-[370px] lg:w-[360px] shrink-0 space-y-[30px]">
      <div className="border border-gray-200 rounded-xl p-8 md:p-6 shadow-sm bg-white">
        <h5 className="font-semibold text-2xl text-[#001D3D] mb-5">
          Event Information:
        </h5>

        <EventInfoList details={eventDetails} />

        <Link
          href="#"
          className="flex items-center justify-center h-14 bg-edpurple text-white font-bold rounded-lg gap-2 hover:bg-[#001D3D] transition-all w-full"
        >
          Get Ticket Now <i className="fa-solid fa-arrow-right-long"></i>
        </Link>

        <div className="mt-6 flex justify-center">
          <SocialShare
            label="Share:"
            data={socialData}
            hoverColour="text-edpurple"
            className="gap-4"
          />
        </div>
      </div>

      {/* Google Map Embed */}
      <div className="rounded-xl overflow-hidden border border-gray-200 h-72">
        <iframe
          src={mapEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          title="Event Location"
          allowFullScreen
        ></iframe>
      </div>
    </aside>
  );
};

export default EventSideBar;
