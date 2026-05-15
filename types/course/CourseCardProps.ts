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
  rating: number;
  currency: string;
}
