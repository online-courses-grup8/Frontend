"use client";

import { useState } from "react";
import { getAssetPath } from "@/lib/assets";
import { ReviewTabProps } from "@/types/CourseDetails/ReviewTab";
import Image from "next/image";
import { StarRating } from "@/components/ui/StarRating";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { submitCourseComment } from "@/services/course-detail-service";
import { toast } from "sonner";

const ReviewTab = ({ data, activeTab, slug }: ReviewTabProps) => {
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;
  const router = useRouter();

  const [userRating, setUserRating] = useState<number>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  console.log(data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});

    // Determine payload based on login state
    const payload = isLoggedIn
      ? { message, rating: userRating }
      : { name, email, message, rating: userRating };

    const promise = submitCourseComment(slug, payload, session?.user?.accessToken)
      .then(() => {
        setName("");
        setEmail("");
        setMessage("");
        setUserRating(0);
        router.refresh(); // Refresh route data to pull fresh comments/reviews
      })
      .catch((err: any) => {
        if (err?.isValidationError && err.errors) {
          setFieldErrors(err.errors);
        }
        throw err;
      })
      .finally(() => {
        setIsSubmitting(false);
      });

    toast.promise(promise, {
      loading: "Submitting your review...",
      success: "Your review has been posted successfully!",
      error: (err: any) => err.message || "Failed to post your review. Please try again.",
    });
  };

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
        <div className="space-y-[30px] mb-[50px]">
          {data.userReviews.map((review, i) => (
            <div
              key={i}
              className="flex xxs:flex-col items-start gap-[15px] pb-[30px] border-b border-[#e5e5e5] last:border-none"
            >
              <div className="user-img rounded-full overflow-hidden w-[60px] h-[60px] shrink-0 relative">
                <Image
                  src={getAssetPath("profile", review.img || "anonymous.jpeg")}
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

        {/* Write a Review Form */}
        <div className="mt-[50px]">
          <h5 className="font-semibold text-[22px] text-edblue mb-[17px]">
            Write a Review
          </h5>

          <StarRating
            rating={userRating}
            setRating={setUserRating}
            isInteractive={true}
          />

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 xxs:grid-cols-1 gap-[30px] xs:gap-[20px] text-[16px]"
            noValidate
          >
            {!isLoggedIn && (
              <>
                <div>
                  <label
                    htmlFor="review-name"
                    className="font-lato font-semibold text-edblue block mb-[12px]"
                  >
                    Your Name*
                  </label>
                  <input
                    type="text"
                    id="review-name"
                    placeholder="Your Name"
                    className={`border h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none ${fieldErrors.name ? "border-red-500" : "border-[#ECECEC]"
                      }`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  {fieldErrors.name && (
                    <p className="text-red-500 text-[14px] mt-[8px]">
                      {fieldErrors.name[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-email"
                    className="font-lato font-semibold text-edblue block mb-[12px]"
                  >
                    Your Email*
                  </label>
                  <input
                    type="email"
                    id="review-email"
                    placeholder="Your Email"
                    className={`border h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none ${fieldErrors.email ? "border-red-500" : "border-[#ECECEC]"
                      }`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  {fieldErrors.email && (
                    <p className="text-red-500 text-[14px] mt-[8px]">
                      {fieldErrors.email[0]}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="col-span-2 xxs:col-span-1">
              <label
                htmlFor="review-message"
                className="font-lato font-semibold text-edblue block mb-[12px]"
              >
                Your Message*
              </label>
              <textarea
                id="review-message"
                placeholder="Your Message"
                className={`border h-[145px] p-[20px] rounded-[4px] w-full focus:outline-none ${fieldErrors.message ? "border-red-500" : "border-[#ECECEC]"
                  }`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
              {fieldErrors.message && (
                <p className="text-red-500 text-[14px] mt-[8px]">
                  {fieldErrors.message[0]}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-edpurple h-[55px] px-[24px] rounded-[10px] text-[16px] font-medium text-white hover:bg-edblue transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Post Review"}
                {!isSubmitting && (
                  <span className="icon pl-[10px]">
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewTab;

