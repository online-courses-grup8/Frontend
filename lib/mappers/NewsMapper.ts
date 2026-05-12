import { NewsCardProps } from "@/types/news/NewsCardProps";
import { getAssetPath } from "@/lib/assets";

/**
 * Maps raw API news data to NewsCardProps.
 * 
 * @param {any} apiData - The raw news data from the backend.
 * @returns {NewsCardProps} Formatted news card props.
 */
export const mapApiToNewsProps = (apiData: any): NewsCardProps => {
  return {
    image: apiData.image || getAssetPath("img", "blog-inner-1.jpg"),
    date: apiData.date || new Date(apiData.created_at).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    title: apiData.title,
    authorName: apiData.author?.name || "Admin",
    authorRole: apiData.author?.role || "Author",
    authorImg: apiData.author?.avatar || getAssetPath("img", "user-2.png"),
    link: apiData.link || `/news/${apiData.slug || apiData.id || ""}`,
  };
};
