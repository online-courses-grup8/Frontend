import { getAssetPath } from "@/lib/assets";
import { ContactInfoItemType } from "@/types/contact/contact";

export const CONTACT_INFO_ITEMS: ContactInfoItemType[] = [
  {
    iconSrc: getAssetPath("icon", "call-msg.svg"),
    label: "Call Us 7/24",
    value: "+208-555-0112",
    href: "tel:+208-555-0112",
  },
  {
    iconSrc: getAssetPath("icon", "mail-at.svg"),
    label: "Make a Quote",
    value: "eventek@gmail.com",
    href: "mailto:eventek@gmail.com",
  },
  {
    iconSrc: getAssetPath("icon", "location-dot-circle.svg"),
    label: "Location",
    value: "4517 Washington ave.",
    href: "",
  },
];
