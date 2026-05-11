import React from "react";
import { getEventBySlug } from "@/services/event-detail.service";
import EventDetailsContent from "@/components/common/event/EventDetailsContent";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { notFound } from "next/navigation";
import EventSideBar from "@/components/common/event/EventSideBar";
import type { Metadata, ResolvingMetadata } from "next";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  // Strip HTML tags for description
  const plainDescription = event.description
    ? event.description.replace(/<[^>]*>?/gm, "").substring(0, 160)
    : "Event Details";

  return {
    title: `${event.title} - Event Details`,
    description: plainDescription,
    openGraph: {
      title: event.title,
      description: plainDescription,
      images: event.image ? [event.image] : [],
    },
  };
}

const EventDetailPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  console.log(event, "ASDDD");
  if (!event) {
    notFound();
  }

  return (
    <main>
      <Breadcrumb Label="Event Details" />
      <section className="py-28 lg:py-20 md:py-14 bg-white">
        <div className="mx-auto max-w-screen-xl px-6 xl:px-10">
          <div className="flex gap-8 lg:gap-5 md:flex-col md:items-center items-start">
            <EventDetailsContent event={event} />
            <EventSideBar event={event} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default EventDetailPage;
