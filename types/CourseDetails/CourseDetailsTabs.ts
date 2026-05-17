import { CourseReviewData } from "./ReviewTab";
import { InstructorData } from "./InstructorTab";
import { CurriculumData } from "./CurriculumTab";
import { CourseOverViewProps } from "./CourseOverview";

export interface CourseDetailsTabsProps {
  reviewData: CourseReviewData;
  instructorData: InstructorData;
  curriculumData: CurriculumData;
  CourseOverviewData: CourseOverViewProps;
  slug: string;
}
