import { getTeacherDetail } from "@/services/teacher-detail-service";
import { fetchAllTeachers, fetchTeachers } from "@/services/teacher-service";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProgressBar from "@/components/common/teacherDetails/ProgressBar";
import { getAssetPath } from "@/lib/assets";
import SocialShare from "@/components/ui/SocialShare";
import TeacherSlider from "@/components/common/teacherDetails/TeacherSlide";

import type { Metadata } from "next";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const data = await getTeacherDetail(slug);
    if (!data) {
      return {
        title: "Teacher Not Found",
      };
    }
    return {
      title: `${data.name} - Teacher Details`,
      description: data.bio || `Meet our expert instructor ${data.name} on Edutics.`,
    };
  } catch (error) {
    return {
      title: "Teacher Details",
      description: "Meet our expert instructors on Edutics.",
    };
  }
}

const TeacherDetailPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const [data, teachersResponse] = await Promise.all([
    getTeacherDetail(slug),
    fetchAllTeachers(),
  ]);

  if (!data) {
    notFound();
  }

  return (
    <main>
      <Breadcrumb Label="Teacher Details" />

      <section className="py-[130px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Profile Card */}
          <div className="flex md:flex-col items-center md:items-start gap-x-[30px] gap-y-[15px] border border-[#E5E5E5] rounded-[12px] p-[30px] xs:p-[20px] xxs:p-[15px]">
            <div className="img shrink-0">
              <img
                src={data.thumbnail}
                alt={data.name}
                className="w-[370px] xxs:max-w-full aspect-[74/75] rounded-[12px] object-cover"
              />
            </div>

            <div className="txt">
              <h3 className="text-[30px] xxs:text-[25px] font-semibold mb-[6px]">
                {data.name}
              </h3>
              <h6 className="text-edgray font-medium text-[16px]">
                {data.role}
              </h6>
              <p className="font-normal text-[16px] text-edgray mt-[16px]">
                {data.bio}
              </p>

              {/* Quick Info List */}
              <ul className="infos border-y border-[#E5E5E5] mt-[31px] lg:mt-[18px] mb-[36px] lg:mb-[26px] py-[24px] lg:py-[14px] xs:py-[11px] flex flex-wrap gap-x-[40px] gap-y-[15px] xs:gap-y-[10px] text-[16px] text-etBlack">
                {data.stats.map((stat, index) => (
                  <li key={index} className="text-[16px]">
                    <span className="font-medium text-edpurple">
                      {stat.label}:
                    </span>{" "}
                    {stat.value}
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <SocialShare
                label="Social Media"
                data={data.socials}
                labelFont="text-edpurple font-medium"
                iconColour="text-edpurple"
                hoverColour="text-edblue"
                className="gap-[16px] mt-[30px]"
              />
            </div>
          </div>

          {/* Professional Info Section */}
          <div className="flex md:flex-col items-center gap-y-[30px] gap-x-[105px] xl:gap-x-[65px] lg:gap-x-[45px] mt-[61px] lg:mt-[51px] sm:mt-[41px] xxs:mt-[31px]">
            {/* Text Content */}
            <div className="flex-1">
              <h5 className="text-[24px] font-semibold text-edblue mb-[12px]">
                {data.professionalInfo.title}
              </h5>
              <p className="text-edgray mb-[13px]">
                {data.professionalInfo.description1}
              </p>
              <p className="text-edgray">
                {data.professionalInfo.description2}
              </p>
            </div>

            {/* Progress Bars */}
            <ProgressBar skills={data.professionalInfo.skills} />
          </div>

          <TeacherSlider teachers={teachersResponse} />
        </div>
      </section>
    </main>
  );
};

export default TeacherDetailPage;
