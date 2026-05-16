"use client";

import HomeEventCard from "@/components/common/event/HomeEventCard";
import HomeEventCardSkeleton from "@/components/common/event/HomeEventCardSkeleton";
import { useUpcomingEvents } from "@/hooks/useUpcomingEvents";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const HomeEvents = () => {
  const { events, loading } = useUpcomingEvents(6);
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
            <h6 className="ed-section-sub-title">upcoming events</h6>
            <h2 className="ed-section-title">upcoming event</h2>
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
              <SwiperSlide key={index}>
                <div className="space-y-[30px]">
                  {chunk.map((event) => (
                    <HomeEventCard key={event.slug} {...event} />
                  ))}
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
