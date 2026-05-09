import { SocialLinkItem } from "@/types/SocialShare";

export interface Skill {
  name: string;
  percentage: number;
}

export interface TeacherStat {
  label: string;
  value: string;
}

export interface TeacherProfessionalInfo {
  title: string;
  description1: string;
  description2: string;
  skills: Skill[];
}

export interface TeacherDetail {
  slug: string;
  name: string;
  role: string;
  thumbnail: string;
  bio: string;
  stats: TeacherStat[];
  socials: SocialLinkItem[];
  professionalInfo: TeacherProfessionalInfo;
}
