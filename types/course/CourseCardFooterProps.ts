export interface CourseFooterProps {
  authorName: string;
  authorImageName: string;
  authorSlug: string;
  rating: number;
  progress?: number; // Optional, sadece enrolled course'larda kullanılacak
}
