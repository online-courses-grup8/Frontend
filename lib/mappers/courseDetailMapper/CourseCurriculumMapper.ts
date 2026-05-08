import {
  CurriculumData,
  CurriculumSection,
  Lesson,
} from "@/types/CourseDetails/CurriculumTab";

/**
 * Transforms the raw curriculum API response into the CurriculumData interface.
 *
 * Expected API shape (Array of sections):
 * [
 *   {
 *     "id": number,
 *     "title": string,
 *     "order": number,
 *     "lessons": [
 *       {
 *         "id": number,
 *         "title": string,
 *         "duration": number, // minutes
 *         "order": number,
 *         "is_preview": boolean
 *       }
 *     ]
 *   }
 * ]
 */
export const mapApiToCurriculum = (apiData: any): CurriculumData => {
  // If apiData is an object with a sections property (old format), handle it
  // Otherwise assume it's the new array format
  const rawSections = Array.isArray(apiData)
    ? apiData
    : (apiData.sections ?? []);

  const sections: CurriculumSection[] = rawSections.map(
    (section: any): CurriculumSection => ({
      id: section.id ?? 0,
      sectionTitle: section.title ?? "",
      order: section.order ?? 0,
      lessons: (section.lessons ?? []).map(
        (lesson: any): Lesson => ({
          id: lesson.id ?? 0,
          title: lesson.title ?? "",
          duration: formatDuration(lesson.duration),
          order: lesson.order ?? 0,
          // Check if this is the very first lesson of the first section
          isPreview: lesson.is_preview,

          // True if lesson.order is NOT 1
          isLocked: !lesson.is_preview,

          // True if the lesson is a preview (based on your request)
          isDone: lesson.is_preview,

          // True only if it's the start of the entire course
          isFirst: section.order === 1 && lesson.order === 1,
        }),
      ),
    }),
  );
  return {
    description: apiData.description ?? "",
    sections,
  };
};

/**
 * Converts a duration value to a user-friendly string.
 * Now assumes number values are minutes based on the new API sample.
 */
const formatDuration = (value: number | string | undefined | null): string => {
  if (value == null) return "";
  if (typeof value === "string") return value;

  // Assuming value is minutes (e.g. 7 -> "7 min")
  // If we want "MM:SS", we'd need to know if it's seconds or minutes.
  // The new API sample has "duration: 7" which is likely minutes.
  return `${value} min`;
};
