export interface EventCardProps {
  slug: string;
  year: string;
  day: string;
  month: string; // e.g., "Oct"
  title: string;
  link: string;
  timeRange: string; // e.g., "11:00 - 13:30"
  description: string;
}

export interface UpcomingEventProps {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string | null;
  category: any;
  timeRange: string;
}

