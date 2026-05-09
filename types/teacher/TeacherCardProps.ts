import { SocialLinkItem } from "@/types/SocialShare";

export interface TeacherCardProps {
  slug: string;
  image: string; // URL or path to the teacher's profile image
  name: string; // Full name of the teacher
  role: string; // Job title or department
  socialLinks: SocialLinkItem[]; // Array of social media objects
  detailsUrl?: string; // Optional link to a full profile page (defaults to '#')
}

import { getAssetPath } from "@/lib/assets";

export const MOCK_TEACHERS: TeacherCardProps[] = [
  {
    slug: "cameron-williamson",
    name: "Cameron Williamson",
    role: "President of Sales",
    image: getAssetPath("img", "teacher-1.jpg"),
    detailsUrl: "/teachers/cameron-williamson",
    socialLinks: [
      { icon: "facebook", href: "https://facebook.com" },
      { icon: "twitter", href: "https://twitter.com" },
      { icon: "linkedin", href: "https://linkedin.com" },
    ],
  },
  {
    slug: "jane-cooper",
    name: "Jane Cooper",
    role: "Art Instructor",
    image: getAssetPath("img", "teacher-2.jpg"),
    detailsUrl: "/teachers/jane-cooper",
    socialLinks: [
      { icon: "facebook", href: "#" },
      { icon: "instagram", href: "#" },
    ],
  },
  {
    slug: "eleanor-pena",
    name: "Eleanor Pena",
    role: "Marketing Coordinator",
    image: getAssetPath("img", "teacher-3.jpg"),
    detailsUrl: "/teachers/eleanor-pena",
    socialLinks: [
      { icon: "linkedin", href: "#" },
      { icon: "twitter", href: "#" },
    ],
  },
  {
    slug: "guy-hawkins",
    name: "Guy Hawkins",
    role: "Software Engineer",
    image: getAssetPath("img", "teacher-1.jpg"),
    detailsUrl: "/teachers/guy-hawkins",
    socialLinks: [
      { icon: "facebook", href: "#" },
      { icon: "linkedin", href: "#" },
    ],
  },
  {
    slug: "guy-hawkins",
    name: "Guy Hawkins",
    role: "Software Engineer",
    image: getAssetPath("img", "teacher-1.jpg"),
    detailsUrl: "/teachers/guy-hawkins",
    socialLinks: [
      { icon: "facebook", href: "#" },
      { icon: "linkedin", href: "#" },
    ],
  },
  {
    slug: "guy-hawkins",
    name: "Guy Hawkins",
    role: "Software Engineer",
    image: getAssetPath("img", "teacher-1.jpg"),
    detailsUrl: "/teachers/guy-hawkins",
    socialLinks: [
      { icon: "facebook", href: "#" },
      { icon: "linkedin", href: "#" },
    ],
  },
  {
    slug: "guy-hawkins",
    name: "Guy Hawkins",
    role: "Software Engineer",
    image: getAssetPath("img", "teacher-1.jpg"),
    detailsUrl: "/teachers/guy-hawkins",
    socialLinks: [
      { icon: "facebook", href: "#" },
      { icon: "linkedin", href: "#" },
    ],
  },
];
