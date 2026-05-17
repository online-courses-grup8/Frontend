import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Tickets",
  description: "View and manage your registered event tickets and passes on Edutics.",
};

export default function MyTicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
