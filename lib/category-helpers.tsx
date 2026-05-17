import { THEMES, Theme } from "@/constants/category-constants";

/**
 * Maps a category slug to a dynamic design theme (color scheme and icon).
 *
 * @param {string} slug - The slug identifier of the category.
 * @param {number} index - The fallback index used to cycle themes if no match is found.
 * @returns {Theme} The matching category theme object.
 */
export function getCategoryTheme(slug: string, index: number): Theme {
  const normSlug = slug.toLowerCase();
  
  if (normSlug.includes("software") || normSlug.includes("development") || normSlug.includes("dev")) {
    return THEMES[0];
  } else if (normSlug.includes("data") || normSlug.includes("science")) {
    return THEMES[1];
  } else if (normSlug.includes("art") || normSlug.includes("design")) {
    return THEMES[2];
  } else if (normSlug.includes("finance") || normSlug.includes("business")) {
    return THEMES[3];
  }
  
  // Dynamic cycling if there are more categories than predefined themes
  return THEMES[index % THEMES.length];
}
