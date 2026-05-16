export interface LessonApiResponse {
  id: number;
  title: string;
  duration: number;
  order: number;
  video_url: string;
  is_completed: boolean;
}

export interface SectionApiResponse {
  id: number;
  title: string;
  order: number;
  lessons: LessonApiResponse[];
}

export interface CurriculumPayload {
  title: string;
  description: string | null;
  sections: SectionApiResponse[];
}

export interface CurriculumApiResponse {
  status: number;
  payload: CurriculumPayload;
  errorMessage: string | null;
}
