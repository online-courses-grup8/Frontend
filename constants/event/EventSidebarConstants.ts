import { getAssetPath } from "@/lib/assets";

export const getEventSidebarDetails = (event: any) => [
  {
    label: "Start Date",
    value: `${event.month} ${event.day}, ${event.year}`,
    icon: getAssetPath("icon", "calender-purple.svg"),
  },
  {
    label: "Duration",
    value: event.timeRange,
    icon: getAssetPath("icon", "clock-purple.svg"),
  },
  {
    label: "Location",
    value: event.location,
    icon: getAssetPath("icon", "location-dot.svg"),
  },
  {
    label: "Phone",
    value: event.phone || "N/A",
    icon: getAssetPath("icon", "phone-volume.svg"),
  },
  {
    label: "Email",
    value: event.email || "N/A",
    icon: getAssetPath("icon", "mail-purple.svg"),
  },
  {
    label: "Language",
    value: event.language,
    icon: getAssetPath("icon", "globe.svg"),
  },
];

export const getEventSocialData = (shareUrl: string, shareText: string) => [
  {
    icon: "fa-facebook-f",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  },
  {
    icon: "fa-twitter",
    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`,
  },
  {
    icon: "fa-linkedin-in",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
  },
];
