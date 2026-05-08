export interface CourseOverViewProps {
  title: string;
  slug: string;
  description: string[];
  requirements: string;
}

export interface CourseMetaProps {
  instructor: {
    name: string;
    image: string;
    role: string;
  };
  category: string;
  rating: number;
}

export interface RawCourseResponse {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  duration: number;
  price: string;
  rating: number;
  lesson_count: number;
  student_count: number;
  certification: boolean;
  language: string;
  level: string;
  instructor: {
    name: string;
    photo: string;
    specialization: string;
  };
  category: {
    name: string;
  };
  requirements?: string;
}

export interface OverviewTabProps {
  data: CourseOverViewProps;
  activeTab: string;
}

