export const NavItems: NavItem[] = [
  {
    label: "Home",
    children: [
      { label: "Home", href: "/" },
      { label: "Home 02", href: "/home-2" },
    ],
  },
  { label: "About us", href: "/about" },
  {
    label: "Courses",
    children: [
      { label: "Courses ", href: "/courses" },
      { label: "Course Details", href: "/course-details" },
    ],
  },
  {
    label: "Pages",
    children: [
      { label: "Teachers", href: "/teachers" },
      { label: "Teacher Details", href: "/teacher-details" },
      { label: "Events", href: "/events" },
      { label: "Events V.2", href: "/events-2" },
      { label: "Event Details", href: "/event-details" },
      { label: "Gallery", href: "/gallery" },
      { label: "FAQ", href: "/faq" },
      { label: "Coming Soon", href: "/coming-soon" },
      { label: "Error 404", href: "/404" },
    ],
  },
  {
    label: "News",
    children: [
      { label: "News Grid", href: "/news-grid" },
      { label: "News Details", href: "/news-details" },
    ],
  },
  { label: "Contact us", href: "/contact" },
];
