"use client";
import React, { useState, Dispatch, SetStateAction } from "react";

interface StarRatingProps {
  rating?: number;
  setRating?: Dispatch<SetStateAction<number>>;
  isInteractive?: boolean;
  color?: string;
  offColor?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating = 0,
  setRating,
  isInteractive = false,
  color = "#FFA319",
  offColor = "#FFA319",
}) => {
  const [hover, setHover] = useState<number>(0);

  const getActiveState = (starValue: number): boolean => {
    if (isInteractive) {
      return starValue <= (hover || rating);
    }
    return starValue <= rating;
  };

  return (
    <div
      className={`flex gap-[7px] text-[14px] ${isInteractive ? "mb-[14px]" : ""}`}
    >
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        const isActive = getActiveState(starValue);

        return (
          <button
            key={index}
            type="button"
            disabled={!isInteractive}
            className={`transition-colors duration-200 ${
              isInteractive
                ? "cursor-pointer hover:scale-110"
                : "cursor-default"
            }`}
            style={{ color: isActive ? color : offColor }}
            onClick={() => isInteractive && setRating?.(starValue)}
            onMouseEnter={() => isInteractive && setHover(starValue)}
            onMouseLeave={() => isInteractive && setHover(0)}
          >
            <i
              className={`${isActive ? "fa-solid" : "fa-regular"} fa-star`}
            ></i>
          </button>
        );
      })}
    </div>
  );
};
