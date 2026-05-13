import { EnrolledCourse } from "@/types/course/EnrolledCourse";

export function mapToEnrolledCourse(raw: any): EnrolledCourse {
  return {
    slug: raw.slug ?? "",
    title: raw.title ?? "",
    imageName: raw.image ?? raw.imageName ?? "",
    progress: raw.progress ?? 0,
    duration: raw.duration ?? "",
    level: raw.level ?? "",
    lessons: raw.lessons_count ?? raw.lessons ?? 0,
    students: raw.students_count ?? raw.students ?? 0,
    price: -1, // Price is not provided in the enrolled courses API response
    authorName:
      raw.instructor?.name ??
      raw.instructor ??
      raw.author_name ??
      raw.authorName ??
      "",
    authorImageName:
      raw.instructor?.image ?? raw.author_image ?? raw.authorImageName ?? "",
    rating: raw.rating ?? 0,
    currency: raw.currency ?? "USD",
  };
}
