export interface SocialLinkItem {
  icon: string;
  href: string;
}

export interface SocialShareProps {
  label: string;
  data: SocialLinkItem[]; // The data is now a required prop
  hoverColour: string;
  labelFont?: string;
  iconColour?: string;
  className?: string;
}
