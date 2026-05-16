export interface CourseCardProps {
  slug: string;
  imageName: string;
  duration: string;
  level: string;
  price?: number;
  title: string;
  students: number;
  lessons: number;
  authorName: string;
  authorImageName: string;
  authorSlug: string;
  rating: number;
  currency: string;
  categorySlug?: string;
  categoryName?: string;
}
