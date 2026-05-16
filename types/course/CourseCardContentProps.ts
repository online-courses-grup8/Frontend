export interface CourseCardContentProps {
  slug: string;
  level: "Beginner" | "Intermediate" | "Expert" | string;
  price?: number;
  title: string;
  students: number;
  lessons: number;
  curreny?: string;
  isEnrolled?: boolean;
}
