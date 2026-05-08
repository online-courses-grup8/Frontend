export interface CourseCardContentProps {
  level: "Beginner" | "Intermediate" | "Expert" | string;
  price: number;
  title: string;
  students: number;
  lessons: number;
  curreny: string;
}
