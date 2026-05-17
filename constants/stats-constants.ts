export interface StatItem {
  id: number;
  icon: string;
  label: string;
  defaultVal: number;
  key: "years_of_experience" | "classes_completed" | "expert_instructors" | "students_enrolled";
}

export const STATS_ITEMS: StatItem[] = [
  {
    id: 1,
    icon: "stat-1.png",
    label: "Year of experience",
    defaultVal: 25,
    key: "years_of_experience",
  },
  {
    id: 2,
    icon: "stat-2.png",
    label: "Class Completed",
    defaultVal: 6500,
    key: "classes_completed",
  },
  {
    id: 3,
    icon: "stat-3.png",
    label: "Experts Instructors",
    defaultVal: 100,
    key: "expert_instructors",
  },
  {
    id: 4,
    icon: "stat-4.png",
    label: "Students Enrolled",
    defaultVal: 6561,
    key: "students_enrolled",
  },
];
