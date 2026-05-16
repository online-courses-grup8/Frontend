import { EnrolledCourseProps } from "@/types/course/EnrolledCourse";

export function mapToEnrolledCourse(raw: any): EnrolledCourseProps {
  return {
    slug: raw.slug ?? "",
    title: raw.title ?? "",

    imageName: raw.thumbnail ?? "default-course.jpg",

    progress: raw.progress ?? 0,

    duration: `${Math.floor(raw.duration / 60)}h ${raw.duration % 60}m`,

    level: raw.level ?? "",

    lessons: raw.lesson_count ?? raw.lessons ?? 0,
    students: raw.student_count ?? raw.students ?? 0,

    authorName: raw.instructor?.name ?? raw.authorName ?? "",
    authorImageName: raw.instructor?.photo ?? raw.authorImageName ?? "",
    authorSlug: raw.instructor?.slug ?? "",

    rating: raw.rating,
  };
}
