import { OverviewTabProps } from "@/types/CourseDetails/CourseOverview";
import React from "react";

const CourseOverviewTab: React.FC<OverviewTabProps> = ({ data, activeTab }) => {
  return (
    <div
      id="overview"
      className={`ed-tab duration-[400ms] ${
        activeTab === "overview" ? "active" : ""
      }`}
    >
      <div>
        <h4 className="font-semibold text-[30px] lg:text-[27px] xs:text-[25px] xxs:text-[23px] text-edblue mt-[28px] mb-[15px]">
          Course Descriptions
        </h4>
        <div className="space-y-[10px]">
          {data.description.map((paragraph, index) => (
            <p key={index} className="text-edgray">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-[30px] lg:text-[27px] xs:text-[25px] xxs:text-[23px] text-edblue mt-[28px] mb-[15px]">
          Requirements for The Course
        </h4>
        <div className="space-y-[10px]">
          <p className="text-edgray">{data.requirements}</p>
        </div>
      </div>
    </div>
  );
};

export default CourseOverviewTab;
