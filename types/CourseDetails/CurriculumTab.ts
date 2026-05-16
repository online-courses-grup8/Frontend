export interface Lesson {
  id: number;
  title: string;
  duration?: string;
  order: number;
  isPreview?: boolean;
  isLocked?: boolean;
  isDone?: boolean;
  isFirst?: boolean;
  videoUrl?: string;
}

export interface CurriculumSection {
  id: number;
  sectionTitle: string;
  order: number;
  lessons: Lesson[];
}

export interface CurriculumData {
  description: string;
  sections: CurriculumSection[];
}

export interface CurriculumTabProps {
  data: CurriculumData;
  activeTab: string;
  courseSlug?: string;
  onRefresh?: () => Promise<void>;
}

