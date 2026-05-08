// ─── Type Imports ─────────────────────────────────────────────────────────────
import { CourseMeta } from "@/constants/courseDetails/CourseMetaData";
import { CurriculumData } from "@/types/CourseDetails/CurriculumTab";
import { InstructorData } from "@/types/CourseDetails/InstructorTab";
import { CourseReviewData } from "@/types/CourseDetails/ReviewTab";
import { RawCourseResponse } from "@/types/CourseDetails/CourseOverview";
import { CourseSideBarProps } from "@/types/CourseDetails/CourseDetailSideBar";
import {
  CourseMetaProps,
  CourseOverViewProps,
} from "@/types/CourseDetails/CourseOverview";

// ─── Mapper Imports ───────────────────────────────────────────────────────────
import { mapApiToCourseReview } from "@/lib/mappers/courseDetailMapper/CourseReviewsMapper";
import { courseInstructorAdapter } from "@/lib/mappers/courseDetailMapper/CourseInstructorMapper";
import { mapApiToCurriculum } from "@/lib/mappers/courseDetailMapper/CourseCurriculumMapper";
import {
  mapApiToOverview,
  mapApiToCourseMeta,
  mapApiToSidebar,
} from "@/lib/mappers/courseDetailMapper/CourseOverviewMapper";
// ─── Utility Imports ─────────────────────────────────────────────────────────
import { fetchJson, REVALIDATE } from "@/lib/fetchJson";
import {
  EMPTY_REVIEWS,
  EMPTY_INSTRUCTOR,
  EMPTY_CURRICULUM,
} from "@/constants/courseDetails/CourseDetailServiceDefaults";

// ─── Constants ────────────────────────────────────────────────────────────────
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// ─── Service Functions ────────────────────────────────────────────────────────

/**
 * Fetches course-level metadata (e.g. category list, global config).
 * Throws on failure — intended for use in server components where an error boundary handles it.
 */
export async function getCourseMeta(): Promise<CourseMeta> {
  return fetchJson<CourseMeta>(
    `${API_BASE_URL}/api/course-meta`,
    REVALIDATE.SHORT,
  );
}

/**
 * Fetches and maps the review data for a given course slug.
 * Returns an empty review structure on failure to allow the page to still render.
 */
export async function getCourseReviews(
  slug: string,
): Promise<CourseReviewData> {
  try {
    const data = await fetchJson(
      `${API_BASE_URL}/api/v1/courses/${slug}/reviews`,
    );
    return mapApiToCourseReview(data);
  } catch (error) {
    console.error("[getCourseReviews]", error);
    return EMPTY_REVIEWS;
  }
}

/**
 * Fetches and maps the instructor data for a given course slug.
 * Returns an empty instructor structure on failure to allow the page to still render.
 */
export async function getInstructorData(slug: string): Promise<InstructorData> {
  try {
    const api = `${API_BASE_URL}/api/v1/courses/${slug}/instructor/`;
    console.log(api);
    const data = await fetchJson(api);
    console.log(data, "HARDCODED");

    return courseInstructorAdapter(data);
  } catch (error) {
    console.error("[getInstructorData]", error);
    return EMPTY_INSTRUCTOR;
  }
}

/**
 * Fetches and maps the curriculum data for a given course slug.
 * Returns an empty curriculum structure on failure to allow the page to still render.
 */
export async function getCurriculumData(slug: string): Promise<CurriculumData> {
  try {
    const data = await fetchJson(
      `${API_BASE_URL}/api/v1/courses/${slug}/curriculum`,
    );
    return mapApiToCurriculum(data);
  } catch (error) {
    console.error("[getCurriculumData]", error);
    return EMPTY_CURRICULUM;
  }
}

/**
 * Fetches the full course overview and maps it into three separate view models:
 * - `overview`  → page title, description, requirements
 * - `meta`      → instructor info, category
 * - `sidebar`   → level, duration, lessons, students, etc.
 *
 * Throws on failure — the caller is responsible for error handling.
 */
export async function getCourseData(slug: string): Promise<{
  overview: CourseOverViewProps;
  meta: CourseMetaProps;
  sidebar: CourseSideBarProps;
}> {
  const data = await fetchJson<RawCourseResponse>(
    `${API_BASE_URL}/api/v1/courses/${slug}/overview`,
  );

  return {
    overview: mapApiToOverview(data),
    meta: mapApiToCourseMeta(data),
    sidebar: mapApiToSidebar(data),
  };
}
