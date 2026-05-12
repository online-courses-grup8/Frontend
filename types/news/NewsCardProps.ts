export interface NewsCardProps {
  /** The main featured image for the blog post */
  image: string;
  /** Published date as a string (e.g., "MARCH 24, 2024") */
  date: string;
  /** The headline of the news article */
  title: string;
  /** Name of the author or editor */
  authorName: string;
  /** Title or role of the author (e.g., "Co Founder") */
  authorRole: string;
  /** URL for the author's avatar image */
  authorImg: string;
  /** The destination URL for the "Read More" links */
  link: string;
  /** Optional custom class for the outer wrapper */
  className?: string;
}
