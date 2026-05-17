import Image from "next/image";
import Link from "next/link";
import CourseMeta from "@/components/common/courseDetails/CourseMeta";
import CourseDetailsTabs from "@/components/common/courseDetails/CourseDetailsTabs";
import RightSideBar from "@/components/common/courseDetails/RightSideBar";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { Suspense } from "react";
import CourseMetaSkeleton from "./CourseMetaSkeleton";
import {
  getCourseData,
  getCourseReviews,
  getCurriculumData,
  getInstructorData,
} from "@/services/course-detail-service";
import type { Metadata } from "next";
import { getAssetPath } from "@/lib/assets";

interface DetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: DetailProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { overview } = await getCourseData(slug);
    const plainDesc = Array.isArray(overview.description)
      ? overview.description.join(" ")
      : overview.description;
    return {
      title: overview.title,
      description: plainDesc || `Learn more about the "${overview.title}" course on Edutics.`,
    };
  } catch (error) {
    return {
      title: "Course Details",
      description: "Learn more about this course on Edutics.",
    };
  }
}

export default async function CourseDetails({ params }: DetailProps) {
  const { slug } = await params;
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "curriculum", label: "Curriculum" },
    { id: "instructor", label: "Instructor" },
    { id: "reviews", label: "Reviews" },
  ];
  const reviewData = await getCourseReviews(slug);
  const instructorData = await getInstructorData(slug);
  const curriculumData = await getCurriculumData(slug);
  console.log(reviewData);
  const { overview, meta, sidebar } = await getCourseData(slug);
  return (
    <>
      <Breadcrumb Label="Course Details" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Cover */}
          <div className="rounded-[8px] overflow-hidden relative z-[2] before:absolute before:inset-0 before:-z-[0] before:bg-edpurple/20 mb-[40px] md:mb-[25px] xs:mb-[15px]">
            <Image
              src={getAssetPath("img", "course-details-img.jpg")}
              alt="Course Cover"
              className="rounded-[8px] w-full aspect-[1170/552]"
              width={1170}
              height={552}
            />
            <Link
              href="https://www.youtube.com/watch?v=ht7vYtWOazI&pp=ygUPY291cnNlIG92ZXJ2aWV3"
              data-fslightbox
              className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[75px] xs:w-[65px] xxs:w-[60px] aspect-square bg-white rounded-full flex items-center justify-center text-[28px] text-edpurple hover:text-black before:absolute before:animate-borderFade before:-inset-[12px] before:border before:border-white before:rounded-full after:absolute after:animate-borderFade after:-inset-[5px] after:border after:border-white after:rounded-full"
            >
              <i className="fa-solid fa-play"></i>
            </Link>
          </div>

          {/* Content */}
          <div className="flex  items-start gap-[30px] lg:gap-[20px] md:flex-col md:items-center">
            <div className="left max-w-full grow">
              <div>
                <h4 className="font-semibold text-[30px] lg:text-[27px] xs:text-[25px] xxs:text-[23px] text-edblue mb-[23px]">
                  {overview.title}
                </h4>

                {/* Course Meta */}
                <Suspense fallback={<CourseMetaSkeleton />}>
                  <CourseMeta {...meta} />
                </Suspense>

                {/* Tabs Container */}
                <CourseDetailsTabs
                  reviewData={reviewData}
                  instructorData={instructorData}
                  curriculumData={curriculumData}
                  CourseOverviewData={overview}
                  slug={slug}
                />
              </div>
            </div>

            {/* Right Sidebar */}
            <RightSideBar sidebarData={sidebar} />
          </div>
        </div>
      </div>
    </>
  );
}
