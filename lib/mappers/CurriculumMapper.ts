import {
  CurriculumPayload,
  LessonApiResponse,
  SectionApiResponse,
} from "@/types/CourseDetails/CurriculumApiResponse";
import {
  CurriculumData,
  CurriculumSection,
  Lesson,
} from "@/types/CourseDetails/CurriculumTab";

export const mapCurriculumApiResponseToData = (
  payload: CurriculumPayload,
): CurriculumData => {
  return {
    description: payload.description || "",
    sections: payload.sections.map(
      (section: SectionApiResponse): CurriculumSection => ({
        id: section.id,
        sectionTitle: section.title,
        order: section.order,
        lessons: section.lessons.map(
          (lesson: LessonApiResponse): Lesson => ({
            id: lesson.id,
            title: lesson.title,
            duration: `${lesson.duration} Min`,
            order: lesson.order,
            isDone: lesson.is_completed,
            isPreview: true, // Defaulting as not specified in API
            isLocked: false, // Defaulting as not specified in API
            videoUrl: lesson.video_url,
          }),
        ),
      }),
    ),
  };
};
