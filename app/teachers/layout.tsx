import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teachers",
  description: "Meet our professional instructors and mentors who will guide your learning journey on Edutics.",
};

export default function TeachersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
