import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses",
  description: "Browse and enroll in our wide range of professional online courses on Edutics.",
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
