export interface CourseRightBarItem {
  icon: string;
  label: string;
}
export interface CourseRightBarProps {
  data: CourseRightBarItem[];
}

export interface CourseSideBarProps {
  id: number;    // Course ID for add to cart
  title: string;
  price: number;
  image: string;
  url: string;
  level: string;
  duration: string;
  lessons: number;
  students: number;
  certifications: boolean;
  language: string;
}
