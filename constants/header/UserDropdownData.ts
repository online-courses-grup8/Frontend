export interface UserDropdownItem {
  href: string;
  label: string;
  iconClass: string;
  iconBgClass: string;
  iconColorClass: string;
}

export const UserDropdownItems: UserDropdownItem[] = [
  {
    href: "/my-home",
    label: "My Home",
    iconClass: "fa-solid fa-house",
    iconBgClass: "bg-indigo-50",
    iconColorClass: "text-edblue",
  },
  {
    href: "/my-courses",
    label: "My Courses",
    iconClass: "fa-solid fa-book-open",
    iconBgClass: "bg-blue-50",
    iconColorClass: "text-edblue",
  },
  {
    href: "/my-tickets",
    label: "My Tickets",
    iconClass: "fa-solid fa-ticket",
    iconBgClass: "bg-green-50",
    iconColorClass: "text-edblue",
  },
  {
    href: "/profile",
    label: "Personal Information",
    iconClass: "fa-solid fa-user",
    iconBgClass: "bg-fuchsia-50",
    iconColorClass: "text-edblue",
  },
];
