import Image from "next/image";
import SocialShare from "@/components/ui/SocialShare";
import { InstructorTabProps } from "@/types/CourseDetails/InstructorTab";
import { getAssetPath } from "@/lib/assets";

const InstructorTab = ({ data, activeTab }: InstructorTabProps) => {
  const ThumbnailImgSrc = getAssetPath("img", data.thumbnail);
  return (
    <div
      id="instructor"
      className={`ed-tab duration-[400ms] ${activeTab === "instructor" ? "active" : ""}`}
      style={{ display: activeTab === "instructor" ? "block" : "none" }}
    >
      <div className="flex sm:flex-col items-center md:items-start gap-x-[30px] gap-y-[15px] mt-[40px]">
        <div className="img shrink-0">
          <Image
            src={ThumbnailImgSrc}
            alt={data.name}
            className="w-[270px] xxs:max-w-full aspect-[74/75] rounded-[12px]"
            width={270}
            height={274}
          />
        </div>
        <div className="txt">
          <h3 className="text-[22px] xxs:text-[20px] font-semibold">
            {data.name}
          </h3>
          <h6 className="text-edgray font-medium text-[16px]">{data.role}</h6>
          <p className="font-normal text-[16px] text-edgray mt-[9px]">
            {data.bio}
          </p>
          <ul className="infos border-y border-[#E5E5E5] mt-[21px] lg:mt-[18px] mb-[20px] py-[18px] lg:py-[14px] xs:py-[11px] flex flex-wrap gap-x-[40px] xl:gap-x-[20px] gap-y-[10px] text-[16px] text-etBlack">
            <li className="text-[16px]">
              <span className="font-medium text-edpurple">Experience:</span>{" "}
              {data.experience}
            </li>
            <li className="text-[16px]">
              <span className="font-medium text-edpurple">Position:</span>{" "}
              {data.position}
            </li>
          </ul>
          <SocialShare
            label="Social Media"
            data={data.socials}
            labelFont="text-edpurple"
            iconColour="text-edpurple"
            hoverColour="text-edblue"
            className="gap-[28px] mt-[22px]"
          />
        </div>
      </div>
    </div>
  );
};

export default InstructorTab;
