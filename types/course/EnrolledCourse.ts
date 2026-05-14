import { CourseCardProps } from "./CourseCardProps";

export interface EnrolledCourseProps extends Omit<
  CourseCardProps,
  "price" | "currency"
> {
  progress: number;
}
