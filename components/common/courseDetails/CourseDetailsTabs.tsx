"use client";

import { tabs } from "@/constants/courseDetails/CourseDetails";
import { useState } from "react";
import InstructorTab from "./CourseDetailsTab/InstructorTab";
import CurriculumTab from "./CourseDetailsTab/CurriculumTab";
import ReviewTab from "./CourseDetailsTab/ReviewTab";
import CourseOverviewTab from "./CourseDetailsTab/OverviewTab";

import { CourseDetailsTabsProps } from "@/types/CourseDetails/CourseDetailsTabs";

export default function CourseDetailsTabs({
  reviewData,
  instructorData,
  curriculumData,
  CourseOverviewData,
  slug,
}: CourseDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState("overview");
  return (
    <div>
      {/* Tab Navs */}
      <div className="ed-course-details-tab-navs border border-[#E5E5E5] rounded-[10px] p-[20px] lg:p-[15px] flex gap-[16px] *:h-[56px] sm:*:h-[46px] *:rounded-[8px] *:flex-auto *:bg-edpurple/[06%] *:px-[20px] lg:*:px-[15px] *:font-semibold overflow-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-nav${activeTab === tab.id ? " active" : ""}`}
            onClick={() => {
              setActiveTab(tab.id);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="ed-course-details-tabs">
        {/* Tab 01 - Overview */}
        <CourseOverviewTab data={CourseOverviewData} activeTab={activeTab} />
        {/* Tab 02 - Curriculum */}
        <CurriculumTab data={curriculumData} activeTab={activeTab} />

        {/* Tab 03 - Instructor */}
        <InstructorTab data={instructorData} activeTab={activeTab} />

        {/* Tab 04 - Reviews */}
        <ReviewTab data={reviewData} activeTab={activeTab} slug={slug} />
      </div>
    </div>
  );
}
