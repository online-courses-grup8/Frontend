"use client";

import LessonRow from "../LessonRow";
import {
  CurriculumData,
  CurriculumTabProps,
} from "@/types/CourseDetails/CurriculumTab";

const CurriculumTab = ({ data, activeTab }: CurriculumTabProps) => {
  return (
    <div
      id="curriculum"
      className={`ed-tab duration-[400ms] ${activeTab === "curriculum" ? "active" : ""}`}
      style={{ display: activeTab === "curriculum" ? "block" : "none" }}
    >
      {/* Intro Description */}
      <div className="mb-[10px]">
        <h4 className="font-semibold text-[30px] lg:text-[27px] xs:text-[25px] xxs:text-[23px] text-edblue mt-[28px] mb-[15px]">
          Course Curriculum
        </h4>
        <div className="space-y-[10px]">
          <p className="text-edgray">{data.description}</p>
        </div>
      </div>

      {/* Dynamic Sections */}
      {data.sections.map((section) => (
        <div key={section.id} className="mt-[32px]">
          <h5 className="font-semibold text-[20px] text-edblue mb-[16px]">
            {section.sectionTitle}
          </h5>
          <div className="space-y-[12px]">
            {section.lessons.map((lesson) => (
              <LessonRow key={lesson.id} {...lesson} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CurriculumTab;
