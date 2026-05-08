import { CurriculumData } from "@/types/CourseDetails/CurriculumTab";
import { InstructorData } from "@/types/CourseDetails/InstructorTab";
import { CourseReviewData } from "@/types/CourseDetails/ReviewTab";

/**
 * Empty fallback returned by getCourseReviews when the API call fails.
 * Allows the page to render gracefully without review data.
 */
export const EMPTY_REVIEWS: CourseReviewData = {
  averageRating: 0,
  totalReviews: 0,
  ratingBreakdown: [],
  userReviews: [],
} as const;

/**
 * Empty fallback returned by getInstructorData when the API call fails.
 * Allows the page to render gracefully without instructor data.
 */
export const EMPTY_INSTRUCTOR: InstructorData = {
  name: "",
  role: "",
  image: "",
  bio: "",
  experience: "",
  position: "",
  socials: [],
  thumbnail: "",
} as const;

/**
 * Empty fallback returned by getCurriculumData when the API call fails.
 * Allows the page to render gracefully without curriculum data.
 */
export const EMPTY_CURRICULUM: CurriculumData = {
  description: "",
  sections: [],
} as const;
