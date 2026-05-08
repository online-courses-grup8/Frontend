"use client";
import React, { useState, Dispatch, SetStateAction } from "react";

interface StarRatingProps {
  rating?: number;
  setRating?: Dispatch<SetStateAction<number>>;
  isInteractive?: boolean;
  color?: string;
  offColor?: string;
  className?: string;
  gap?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating = 0,
  setRating,
  isInteractive = false,
  color = "#FFA319",
  offColor = "#FFA319",
  className = "text-[14px]",
  gap = "7px",
}) => {
  const [hover, setHover] = useState<number>(0);

  const renderStar = (starValue: number) => {
    const currentRating = hover || rating;
    const isFull = starValue <= currentRating;
    const isHalf = !isFull && starValue - 0.5 <= currentRating;

    let starClass = "fa-regular fa-star";
    let starColor = offColor;

    if (isFull) {
      starClass = "fa-solid fa-star";
      starColor = color;
    } else if (isHalf) {
      starClass = "fa-solid fa-star-half-stroke";
      starColor = color;
    }

    return (
      <i 
        className={starClass} 
        style={{ color: starColor }}
      />
    );
  };

  return (
    <div
      className={`flex ${isInteractive ? "mb-[14px]" : ""} ${className}`}
      style={{ gap }}
    >
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;

        return (
          <button
            key={index}
            type="button"
            disabled={!isInteractive}
            className={`transition-all duration-200 ${
              isInteractive
                ? "cursor-pointer hover:scale-110"
                : "cursor-default"
            }`}
            onClick={() => isInteractive && setRating?.(starValue)}
            onMouseEnter={() => isInteractive && setHover(starValue)}
            onMouseLeave={() => isInteractive && setHover(0)}
          >
            {renderStar(starValue)}
          </button>
        );
      })}
    </div>
  );
};
