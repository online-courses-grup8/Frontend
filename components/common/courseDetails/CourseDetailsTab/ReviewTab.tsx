"use client";

import { getAssetPath } from "@/lib/assets";
import { ReviewTabProps } from "@/types/CourseDetails/ReviewTab";
import Image from "next/image";
import { StarRating } from "@/components/ui/StarRating";

const ReviewTab = ({ data, activeTab }: ReviewTabProps) => {
  return (
    <div
      id="reviews"
      className={`ed-tab duration-[400ms] ${activeTab === "reviews" ? "active" : ""}`}
    >
      <div className="ed-course-details-review mt-[40px]">
        {/* Overview Header */}
        <div className="review-overview flex xxs:flex-col gap-[22px] gap-y-[10px] items-center mb-[42px]">
          <div className="average-rating-area text-center shrink-0">
            <h3 className="font-medium text-[50px] leading-[0.7] mb-[14px]">
              {data.averageRating}
            </h3>
            <div className="star mb-[10px]">
              <StarRating
                rating={data.averageRating}
                color="#FDA92B"
                className="text-[11px] justify-center"
                gap="4px"
              />
            </div>
            <span className="rating-amount text-edgray text-[13px]">
              {data.totalReviews} reviews
            </span>
          </div>

          {/* Rating Breakdown */}
          <div className="review-breakdown grow xxs:w-full">
            {data.ratingBreakdown.map(({ star, width }) => (
              <ul key={star} className="flex items-center gap-[15px] mb-2">
                <li className="star w-[11px] shrink-0 font-kanit text-edgray text-[16px]">
                  {star}
                </li>
                <li className="bar bg-[#E8EAED] w-full h-[12px] rounded-full relative">
                  <div
                    className="filled bg-[#FDA92B] rounded-full absolute top-0 left-0 h-full transition-all duration-1000"
                    style={{ width: activeTab === "reviews" ? width : "0%" }}
                  />
                </li>
              </ul>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <h4 className="font-semibold text-[30px] mb-[28px]">Reviews</h4>
        <div className="space-y-[30px]">
          {data.userReviews.map((review, i) => (
            <div
              key={i}
              className="flex xxs:flex-col items-start gap-[15px] pb-[30px] border-b border-[#e5e5e5] last:border-none"
            >
              <div className="user-img rounded-full overflow-hidden w-[60px] h-[60px] shrink-0 relative">
                <Image
                  src={getAssetPath("img", review.img || "anonymous.jpeg")}
                  alt={review.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="grow">
                <div className="flex items-center justify-between mb-[9px]">
                  <div>
                    <h5 className="font-semibold text-[18px] mb-[4px]">
                      {review.name}
                    </h5>
                    <h6 className="text-edgray text-[14px]">{review.date}</h6>
                  </div>
                  <div className="flex">
                    <StarRating
                      rating={review.rating}
                      color="#FFA41B"
                      className="text-[12px]"
                      gap="4px"
                    />
                  </div>
                </div>
                <p className="text-edgray leading-[1.8]">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewTab;
