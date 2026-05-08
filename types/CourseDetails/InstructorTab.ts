import { SocialLinkItem } from "../SocialShare";

export interface InstructorData {
  name: string;
  role: string;
  image: string;
  thumbnail: string;
  bio: string;
  experience: string;
  position: string;
  socials: SocialLinkItem[];
}

export interface InstructorTabProps {
  data: InstructorData;
  activeTab: string;
}

