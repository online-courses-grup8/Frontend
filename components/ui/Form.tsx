"use client";
import React, { useState } from "react";
import { StarRating } from "./StarRating";

interface FeedbackFormProps {
  title?: string;
  showStars?: boolean;
  textareaLabel?: string;
  textareaPlaceholder?: string;
  buttonText?: string;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({
  title = "Write a Review",
  showStars = true,
  textareaLabel = "Your Message*",
  textareaPlaceholder = "Your Message",
  buttonText = "Post Review",
}) => {
  const [userRating, setUserRating] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Rating Submitted:", userRating);
    // Add your submission logic here
  };

  return (
    <div className="mt-[50px]">
      <h5 className="font-semibold text-[22px] text-edblue mb-[17px]">
        {title}
      </h5>

      {showStars && (
        <StarRating
          rating={userRating}
          setRating={setUserRating}
          isInteractive={true}
        />
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 xxs:grid-cols-1 gap-[30px] xs:gap-[20px] text-[16px]"
      >
        <div>
          <label
            htmlFor="user-name"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            Your Name*
          </label>
          <input
            type="text"
            id="user-name"
            placeholder="Your Name"
            className="border border-[#ECECEC] h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="user-email"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            Your Email*
          </label>
          <input
            type="email"
            id="user-email"
            placeholder="Your Email"
            className="border border-[#ECECEC] h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none"
            required
          />
        </div>

        <div className="col-span-2 xxs:col-span-1">
          <label
            htmlFor="user-message"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            {textareaLabel}
          </label>
          <textarea
            id="user-message"
            placeholder={textareaPlaceholder}
            className="border border-[#ECECEC] h-[145px] p-[20px] rounded-[4px] w-full focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <button
            type="submit"
            className="bg-edpurple h-[55px] px-[24px] rounded-[10px] text-[16px] font-medium text-white hover:bg-edblue transition-all"
          >
            {buttonText}
            <span className="icon pl-[10px]">
              <i className="fa-solid fa-arrow-right-long"></i>
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;
