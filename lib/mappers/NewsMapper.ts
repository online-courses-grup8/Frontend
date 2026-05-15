import { getAssetPath } from "@/lib/assets";
import { NewsCardProps } from "@/types/news/NewsCardProps";

/**
 * Maps raw API news data to NewsCardProps.
 *
 * @param {any} apiData - The raw news data from the backend.
 * @returns {NewsCardProps} Formatted news card props.
 */
export const mapApiToNewsProps = (apiData: any): NewsCardProps => {
  return {
    image: getAssetPath("img", apiData.thumbnail),
    date: new Date(apiData.created_at).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    title: apiData.title,
    authorName: apiData.author_name,
    authorRole: apiData.author_position,
    authorImg: getAssetPath("img", apiData.author_photo),
    link: apiData.link || `/news/${apiData.slug || apiData.id || ""}`,
  };
};
