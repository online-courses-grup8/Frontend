export interface CourseRightBarItem {
  icon: string;
  label: string;
}
export interface CourseRightBarProps {
  data: CourseRightBarItem[];
}

export interface CourseSideBarProps {
  level: string;
  duration: string;
  lessons: number;
  students: number;
  certifications: boolean;
  language: string;
}
