import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming Soon",
  description: "We are coming very soon with exciting new features and learning opportunities.",
};

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
