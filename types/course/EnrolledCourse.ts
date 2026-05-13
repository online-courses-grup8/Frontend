import { CourseCardProps } from "./CourseCardProps";

export interface EnrolledCourse extends CourseCardProps {
  progress: number;
}
