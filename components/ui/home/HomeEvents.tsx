"use client";

import EmptyState from "@/components/common/myCourse/EmptyState";
import HomeEventCard from "@/components/common/event/HomeEventCard";
import EventCard from "@/components/common/event/EventCard";
import HomeEventCardSkeleton from "@/components/common/event/HomeEventCardSkeleton";
import { useUpcomingEvents } from "@/hooks/useUpcomingEvents";
import { useMyEvents } from "@/hooks/useMyEvents";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface HomeEventsProps {
  accessToken?: string;
  isMyEvents?: boolean;
}

const HomeEvents = ({ accessToken, isMyEvents = false }: HomeEventsProps) => {
  const { events: standardEvents, loading: loadingStandard } = useUpcomingEvents(6);
  const { events: myEvents, loading: loadingMyEvents } = useMyEvents(accessToken || "", 6);
  console.log(myEvents);
  const events = isMyEvents && accessToken ? myEvents : standardEvents;
  const loading = isMyEvents && accessToken ? loadingMyEvents : loadingStandard;

  // Helper to chunk events into arrays of 2
  const chunkedEvents = [];
  if (!loading && events) {
    for (let i = 0; i < events.length; i += 2) {
      chunkedEvents.push(events.slice(i, i + 2));
    }
  }

  return (
    <section className="ed-2-events py-[120px] xl:py-[80px] md:py-[60px]">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        {/* heading */}
        <div className="flex flex-wrap items-end justify-between gap-x-[30px] gap-y-[15px] border-b border-[#002147]/15 pb-[32px] xxs:pb-[22px] mb-[40px] xxs:mb-[30px]">
          <div className="left">
            <h6 className="ed-section-sub-title">
              {isMyEvents ? "My Events" : "upcoming events"}
            </h6>
            <h2 className="ed-section-title">
              {isMyEvents ? "My Events" : "upcoming event"}
            </h2>
          </div>
          {/* nav */}
          <div className="ed-2-events-slider-nav flex gap-[15px] *:w-[40px] *:h-[40px] *:rounded-full *:border *:border-[#808080]/20 *:text-black *:text-[18px] *:flex *:items-center *:justify-center">
            <button className="prev hover:bg-edpurple hover:border-edpurple hover:text-white transition-colors">
              <i className="fa-solid fa-angle-left"></i>
            </button>
            <button className="next hover:bg-edpurple hover:border-edpurple hover:text-white transition-colors">
              <i className="fa-solid fa-angle-right"></i>
            </button>
          </div>
        </div>

        {/* events slider */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-[30px] md:gap-[20px]">
            {[...Array(2)].map((_, i) => (
              <HomeEventCardSkeleton key={i} />
            ))}
          </div>
        ) : events.length === 0 ? (
          <EmptyState
            icon="fa-calendar-days"
            title={isMyEvents ? "No events joined yet" : "No upcoming events"}
            description={
              isMyEvents
                ? "You haven't joined any events yet. Check out our upcoming events and register today!"
                : "There are no upcoming events scheduled at the moment. Keep an eye out for updates!"
            }
            linkHref="/events"
            linkLabel="Explore Events"
          />
        ) : (
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".ed-2-events-slider-nav .next",
              prevEl: ".ed-2-events-slider-nav .prev",
            }}
            spaceBetween={30}
            slidesPerView={2}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
            className="ed-2-events-slider"
          >
            {chunkedEvents.map((chunk, index) => (
              <SwiperSlide key={`chunk-${index}`}>
                <div className="space-y-[30px]">
                  {chunk.map((event, idx) => {
                    const uniqueKey = event.slug || (event as any).id || `event-${index}-${idx}`;
                    return isMyEvents && accessToken ? (
                      <EventCard key={uniqueKey} {...(event as any)} />
                    ) : (
                      <HomeEventCard key={uniqueKey} {...(event as any)} />
                    );
                  })}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default HomeEvents;
