import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Discover upcoming webinars, live classes, workshops, and student events on Edutics.",
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
