import {
  CourseReviewData,
  RatingBreakdown,
  UserReview,
} from "@/types/CourseDetails/ReviewTab";

/**
 * Mappings and helper functions to transform API response to CourseReviewData
 */
export const mapApiToCourseReview = (apiData: any): CourseReviewData => {
  const total = apiData.total_reviews || 0;

  // 1. Transform rating_distribution (object) to RatingBreakdown (array)
  // We iterate from 5 down to 1 to match standard UI layouts
  const ratingBreakdown: RatingBreakdown[] = [5, 4, 3, 2, 1].map((star) => {
    const count = apiData.rating_distribution[star] || 0;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

    return {
      star,
      width: `${percentage}%`,
    };
  });

  // 2. Map individual reviews
  const userReviews: UserReview[] = apiData.reviews.map((rev: any) => ({
    name: rev.name,
    // Formatting the date to a readable string (e.g., May 6, 2026)
    date: new Date(rev.created_at).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    img: rev.photo, // Fallback avatar generator
    rating: rev.rating,
    comment: rev.message,
  }));

  return {
    averageRating: apiData.average_rating,
    totalReviews: total, // You could add logic here to format "1000" as "1K"
    ratingBreakdown,
    userReviews,
  };
};
