import { CourseRightBarItem } from "@/types/CourseDetails/CourseDetailSideBar";
import { SocialLinkItem } from "@/types/SocialShare";

export const sidebarConfig = [
  { key: "level", icon: "calender-purple.svg", label: "Level:" },
  { key: "duration", icon: "clock-purple.svg", label: "Duration:" },
  { key: "lessons", icon: "lesson-purple.svg", label: "Lessons:" },
  { key: "students", icon: "user-group-purple.svg", label: "Students:" },
  { key: "certifications", icon: "medal.svg", label: "Certifications:" },
  { key: "language", icon: "globe.svg", label: "Language:" },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { href: "#", icon: "fa-facebook-f" },
  { href: "#", icon: "fa-twitter" }, // or fa-x-twitter per image_e17b9b.png
  { href: "#", icon: "fa-linkedin-in" },
  { href: "#", icon: "fa-youtube" },
];
