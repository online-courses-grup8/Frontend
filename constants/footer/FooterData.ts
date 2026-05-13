import { getAssetPath } from "@/lib/assets";

export const QUICK_LINKS = [
  { name: "Edutics About", href: "#" },
  { name: "Contact Us", href: "#" },
  { name: "Blog & News", href: "#" },
  { name: "FAQ’S", href: "#" },
  { name: "Login / Register", href: "#" },
];

export const MAIN_NAVIGATION = [
  { name: "Admission", href: "#" },
  { name: "Research", href: "#" },
  { name: "Academics", href: "#" },
  { name: "Student Life", href: "#" },
  { name: "Conferences", href: "#" },
];

export const SOCIAL_LINKS = [
  { icon: "fa-brands fa-facebook-f", href: "#" },
  { icon: "fa-brands fa-x-twitter", href: "#" },
  { icon: "fa-brands fa-linkedin-in", href: "#" },
  { icon: "fa-brands fa-youtube", href: "#" },
];

export const CONTACT_INFO = [
  {
    icon: "call-icon-yellow.svg",
    text: "+6108-666-0112",
    href: "tel:+6108-666-0112",
  },
  {
    icon: "message-yellow.svg",
    text: "info@gmail.com",
    href: "mailto:info@gmail.com",
  },
];

export const FOOTER_CONTENT = {
  aboutText:
    "Nullam interdum libero vitae pretium aliquam donec nibh purus laoreet in ullamcorper vel malesuada sit amet enim.",
  newsletterTitle: "Newsletter",
  newsletterDescription:
    "Sign up to seargin weekly newsletter to get the latest updates.",
  copyright: "All Copyright 2024 by Edutics",
  logo: "logo-light.png",
  submitIcon: "submit-icon.svg",
  quickLinksTitle: "Quick Links",
  mainNavTitle: "Main Navigation",
  socialLabel: "Follow on",
};

export const FOOTER_STYLES = {
  headerStyle:
    "font-semibold text-[18px] pb-[15px] mb-[30px] relative before:absolute before:bottom-0 before:left-0 before:h-[1.5px] before:w-[20px] before:bg-edyellow after:absolute after:bottom-0 after:left-[30px] after:h-[1.5px] after:w-[63px] after:bg-white",
};

export const FOOTER_IMG_SRC = getAssetPath("img", FOOTER_CONTENT.logo);
export const FOOTER_SUBMIT_ICON_SRC = getAssetPath("icon", FOOTER_CONTENT.submitIcon);
export const FOOTER_CONTACT_ICONS_SRC = CONTACT_INFO.map((item) => getAssetPath("icon", item.icon));