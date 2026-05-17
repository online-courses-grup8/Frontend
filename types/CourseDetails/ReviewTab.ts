/**
 * Individual user review structure
 */
export interface UserReview {
  name: string;
  date: string;
  img: string; // URL or path to the user's avatar
  rating: number; // e.g., 1 to 5
  comment: string;
}

/**
 * Represents a single row in the rating bar chart (e.g., 5 stars -> 85%)
 */
export interface RatingBreakdown {
  star: number; // The star level (1, 2, 3, 4, 5)
  width: string; // The percentage string for CSS width (e.g., "85%")
}

/**
 * The main interface for the Course Review data
 */
export interface CourseReviewData {
  averageRating: number; // e.g., 4.3
  totalReviews: number; // e.g., "2.33K" or "2330"
  ratingBreakdown: RatingBreakdown[];
  userReviews: UserReview[];
}

export interface ReviewTabProps {
  data: CourseReviewData;
  activeTab: string;
  slug: string;
}


