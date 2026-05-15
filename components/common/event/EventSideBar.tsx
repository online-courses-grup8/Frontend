"use client";
import SocialShare from "@/components/ui/SocialShare";
import {
  getEventSidebarDetails,
  getEventSocialData,
} from "@/constants/event/EventSidebarConstants";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { useTickets } from "@/hooks/useTickets";
import { EventSidebarProps } from "@/types/eventDetails/EventSidebar";
import EventInfoList from "./EventInfoList";

const EventSideBar = ({ event }: EventSidebarProps) => {
  const { registerTicket, isRegistering } = useTickets();
  const eventDetails = getEventSidebarDetails(event);

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/events/${event.slug}`;
  const shareText = encodeURIComponent(`Check out this event: ${event.title}`);

  const socialData = getEventSocialData(shareUrl, shareText);

  // Dynamic Google Map URL based on coordinates or location name

  const mapEmbedUrl = useGoogleMaps({
    latitude: event.latitude,
    longitude: event.longitude,
    location: event.location,
  });
  return (
    <aside className="right max-w-full w-[370px] lg:w-[360px] shrink-0 space-y-[30px]">
      <div className="border border-gray-200 rounded-xl p-8 md:p-6 shadow-sm bg-white">
        <h5 className="font-semibold text-2xl text-[#001D3D] mb-5">
          Event Information:
        </h5>

        <EventInfoList details={eventDetails} />

        <button
          onClick={() => registerTicket(event.id ?? undefined)}
          disabled={isRegistering}
          className="flex items-center justify-center h-14 bg-edpurple text-white font-bold rounded-lg gap-2 hover:bg-[#001D3D] transition-all w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRegistering ? "Processing..." : "Get Ticket Now"}{" "}
          <i className="fa-solid fa-arrow-right-long"></i>
        </button>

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
