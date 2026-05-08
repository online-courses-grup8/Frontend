import { InstructorData } from "@/types/CourseDetails/InstructorTab";
import { SocialLinkItem } from "@/types/SocialShare";

// The adapter function
const getFontAwesomeIcon = (platform: string): string => {
  const iconMap: Record<string, string> = {
    facebook: "fa-facebook-f",
    twitter: "fa-x-twitter",
    linkedin: "fa-linkedin-in",
    instagram: "fa-instagram",
  };

  // Returns the mapped icon or a default if the platform is unknown
  return iconMap[platform] || `fa-${platform}`;
};

export const courseInstructorAdapter = (apiData: any): InstructorData => {
  const socialKeys = ["facebook", "instagram", "linkedin", "twitter"];
  const socials: SocialLinkItem[] = socialKeys
    .filter((key) => apiData[key] !== null)
    .map((key) => ({
      icon: getFontAwesomeIcon(key),
      href: apiData[key],
    }));

  const data = {
    name: apiData.name,
    role: apiData.specialization,
    image: apiData.photo,
    thumbnail: apiData.thumbnail,
    bio: `${apiData.bio_hardskill} ${apiData.bio_softskill}`,
    experience: `${apiData.experience} years`,
    position: apiData.position,
    socials: socials,
  };

  return data;
};
