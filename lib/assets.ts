const BASE_URL = process.env.NEXT_PUBLIC_ASSET_URL;

/**
 * Generates a clean URL for images or icons.
 * @param type - 'img' or 'icon'
 * @param name - the filename from the DB
 */
export const getAssetPath = (type: "img" | "icon" | "profile", name: string | null) => {
  const path = type === "icon" ? "img/icon" : type === "profile" ? "profile" : "img";
  if (!name) return `${BASE_URL}/${path}/`;

  return `${BASE_URL}/${path}/${name}`;
};
