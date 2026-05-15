export interface EventDetail {
  id: number | null;
  title: string;
  slug: string;
  description: string;
  requirements: string | null;
  date: string; // ISO string
  startTime: string;
  endTime: string;
  hallNumber: string | null;
  location: string;
  latitude: number | null;
  longitude: number | null;
  isOnline: boolean;
  language: string;
  requirementsList: string[];
  phone: string | null;
  email: string | null;
  image: string | null;
  image2: string | null;
  image3: string | null;

  // Mapped fields for UI consistency
  year: string;
  day: string;
  month: string;
  timeRange: string;
}
