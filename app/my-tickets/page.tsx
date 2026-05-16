"use client";

import TicketCard from "@/components/common/event/TicketCard";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import TicketCardSkeleton from "@/components/ui/ticket/TicketCardSkeleton";
import { useTickets } from "@/hooks/useTickets";

const MyTicketPage = () => {
  const { tickets, currentPage, totalPages, setCurrentPage, loading } =
    useTickets(3);

  return (
    <main className="bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100">
      <Breadcrumb Label="My Tickets" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Grid Container */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-[30px] lg:gap-[20px]">
            {loading ? (
              // Render 4 Skeletons while loading
              [...Array(6)].map((_, i) => (
                <TicketCardSkeleton key={`skeleton-${i}`} />
              ))
            ) : tickets.length > 0 ? (
              // Render tickets
              tickets.map((ticket) => (
                <TicketCard key={ticket.ticketId} {...ticket} />
              ))
            ) : (
              // Empty State
              <div className="col-span-full text-center py-10">
                <p className="text-edgray text-lg">
                  You don&apos;t have any tickets yet.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default MyTicketPage;
