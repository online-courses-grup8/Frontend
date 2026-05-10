"use client";

import EventCard from "@/components/common/event/EventCard";
import EventCardSkeleton from "@/components/common/event/EventCardSkeleton";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import { useEvents } from "@/hooks/useEvents";

const EventsPage = () => {
  const initialLimit = 6;
  const { events, currentPage, totalPages, setCurrentPage, loading } = useEvents(initialLimit);

  return (
    <>
      <Breadcrumb Label="Events" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-[30px] md:gap-[20px]">
            {loading ? (
              Array.from({ length: initialLimit }).map((_, i) => (
                <EventCardSkeleton key={i} />
              ))
            ) : (
              events.map((event) => (
                <EventCard key={event.slug} {...event} />
              ))
            )}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  );
};

export default EventsPage;
