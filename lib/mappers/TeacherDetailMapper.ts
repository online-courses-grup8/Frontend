import {
  TeacherDetail,
  Skill,
  TeacherStat,
} from "@/types/teacher/TeacherDetail";
import { SocialLinkItem } from "@/types/SocialShare";
import { getAssetPath } from "@/lib/assets";

const getFontAwesomeIcon = (platform: string): string => {
  const iconMap: Record<string, string> = {
    facebook: "fa-facebook-f",
    twitter: "fa-x-twitter",
    linkedin: "fa-linkedin-in",
    instagram: "fa-instagram",
  };

  return iconMap[platform] || `fa-${platform}`;
};

export const mapApiToTeacherDetail = (apiData: any): TeacherDetail => {
  const socialKeys = ["facebook", "instagram", "linkedin", "twitter"];

  const socialLinks: SocialLinkItem[] = socialKeys
    .filter(
      (key) =>
        apiData[key] !== null &&
        apiData[key] !== undefined &&
        apiData[key] !== "",
    )
    .map((key) => ({
      icon: getFontAwesomeIcon(key),
      href: apiData[key],
    }));

  const stats: TeacherStat[] = [
    { label: "Experience", value: `${apiData.experience} Years` },
    { label: "Position", value: apiData.position },
    { label: "Phone", value: apiData.phone_number },
  ];

  const skills: Skill[] = (apiData.skills || []).map((s: any) => ({
    name: s.skill,
    percentage: s.percentage,
  }));

  return {
    slug: apiData.slug,
    name: apiData.name,
    role: apiData.position,
    thumbnail: getAssetPath("img", apiData.thumbnail),
    bio: `${apiData.bio_hardskill} ${apiData.bio_softskill}`,
    stats: stats,
    socials: socialLinks,
    professionalInfo: {
      title: "Professional Info",
      description1: apiData.bio_softskill,
      description2: apiData.bio_hardskill,
      skills: skills,
    },
  };
};
