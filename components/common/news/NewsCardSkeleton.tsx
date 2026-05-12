import React from "react";

const NewsCardSkeleton = () => {
  return (
    <div className="max-w-[450px] w-full animate-pulse">
      {/* Main Image Skeleton */}
      <div className="rounded-[8px] bg-gray-200 aspect-[450/294] w-full" />

      {/* Content Card Skeleton */}
      <div className="bg-white mx-[20px] lg:mx-[15px] shadow-[0_4px_25px_rgba(0,0,0,0.06)] p-[25px] lg:p-[20px] rounded-[8px] -mt-[67px] relative z-10">
        {/* Date Skeleton */}
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-[10px]" />

        {/* Title Skeleton (Two lines) */}
        <div className="space-y-2 mb-2">
          <div className="h-6 bg-gray-200 rounded w-full" />
          <div className="h-6 bg-gray-200 rounded w-3/4" />
        </div>

        {/* Footer / Author Section */}
        <div className="flex justify-between items-center border-t border-gray-100 pt-[30px] md:pt-[20px] mt-[33px] md:mt-[23px]">
          <div className="flex items-center gap-[10px]">
            {/* Avatar Skeleton */}
            <div className="w-[44px] aspect-square rounded-full bg-gray-200" />

            <div className="space-y-2">
              {/* Name Skeleton */}
              <div className="h-4 bg-gray-200 rounded w-20" />
              {/* Role Skeleton */}
              <div className="h-3 bg-gray-200 rounded w-16" />
            </div>
          </div>

          {/* Arrow Icon Skeleton */}
          <div className="w-6 h-6 bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default NewsCardSkeleton;
