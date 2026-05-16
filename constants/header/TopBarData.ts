export const NavItems: NavItem[] = [
  {
    label: "Home",
    children: [
      { label: "Home", href: "/" },
    ],
  },
  { label: "About us", href: "/about" },
  {
    label: "Courses ", href: "/courses",
  },
  {
    label: "Pages",
    children: [
      { label: "Teachers", href: "/teachers" },
      { label: "Events", href: "/events" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "News ", href: "/news" },
  { label: "Contact us", href: "/contact" },
];
