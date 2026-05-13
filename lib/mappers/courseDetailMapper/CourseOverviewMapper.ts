import {
  CourseMetaProps,
  CourseOverViewProps,
  RawCourseResponse,
} from "@/types/CourseDetails/CourseOverview";
import { CourseSideBarProps } from "@/types/CourseDetails/CourseDetailSideBar";

/** Capitalizes the first letter of a string. */
const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);

/**
 * Converts a total duration in minutes to a human-readable string.
 * e.g. 800 → "13h 20m"
 */
const formatDurationHours = (totalMinutes: number): string => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};

export const mapApiToOverview = (data: RawCourseResponse): CourseOverViewProps => ({
  title: data.title,
  slug: data.slug,
  description: data.description.split(/(?<=[.!?])\s+/),
  requirements: data.requirements || "No specific requirements for this course.",
});

export const mapApiToCourseMeta = (data: RawCourseResponse): CourseMetaProps => ({
  instructor: {
    name: data.instructor.name,
    image: data.instructor.photo,
    role: data.instructor.specialization,
  },
  category: data.category.name,
  rating: data.rating,

});

export const mapApiToSidebar = (data: RawCourseResponse): CourseSideBarProps => ({
  id: data.id,
  title: data.title,
  price: parseFloat(data.price),
  image: data.thumbnail,
  url: `/courses/${data.slug}`,
  level: capitalize(data.level),
  duration: formatDurationHours(data.duration),
  lessons: data.lesson_count,
  students: data.student_count,
  certifications: data.certification,
  language: data.language,
});
