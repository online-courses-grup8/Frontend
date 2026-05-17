import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News",
  description: "Stay up-to-date with the latest education trends, company news, and learning tips from Edutics.",
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
