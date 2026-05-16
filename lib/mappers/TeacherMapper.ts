import { TeacherCardProps } from "@/types/teacher/TeacherCardProps";
import { SocialLinkItem } from "@/types/SocialShare";
import { getAssetPath } from "../assets";
import { PaginatedResponse } from "@/types/PaginationProps";
import { adaptPaginatedResponse } from "./BaseMapper";

/**
 * Maps a social media platform name to its corresponding FontAwesome icon class.
 */
const getFontAwesomeIcon = (platform: string): string => {
  const iconMap: Record<string, string> = {
    facebook: "fa-brands fa-facebook-f",
    twitter: "fa-brands fa-x-twitter",
    linkedin: "fa-brands fa-linkedin-in",
    instagram: "fa-brands fa-instagram",
  };

  return iconMap[platform] || `fa-brands fa-${platform}`;
};

/**
 * Maps and transforms raw Teacher API data into the TeacherCardProps interface format.
 *
 * @param {any} apiData - The raw teacher data object returned from the backend.
 * @returns {TeacherCardProps} A formatted object ready to be passed as props to a TeacherCard component.
 */
export const mapApiToTeacherProps = (apiData: any): TeacherCardProps => {
  const socialKeys = ["facebook", "instagram", "linkedin", "twitter"];

  const socialLinks: SocialLinkItem[] = socialKeys
    .filter((key) => apiData[key] !== null && apiData[key] !== undefined)
    .map((key) => ({
      icon: getFontAwesomeIcon(key),
      href: apiData[key],
    }));

  return {
    slug: apiData.slug,
    name: apiData.name,
    role: apiData.position || apiData.specialization || "Teacher",
    image: getAssetPath("img", apiData.thumbnail) || "",
    socialLinks: socialLinks,
    detailsUrl: apiData.slug ? `/teachers/${apiData.slug}` : "#",
  };
};

/**
 * Adapts the standardized raw API response containing a payload with paginated teachers.
 *
 * @param {any} rawResponse - The full response object from the backend.
 * @param {number} limit - The items per page used in the request (default 6).
 * @param {number} page - Optional current page number.
 * @returns {PaginatedResponse<TeacherCardProps>}
 */
export const adaptRawResponse = (
  rawResponse: any,
  limit: number = 6,
  page?: number
): PaginatedResponse<TeacherCardProps> => {
  return adaptPaginatedResponse(rawResponse, mapApiToTeacherProps, limit, page);
};
