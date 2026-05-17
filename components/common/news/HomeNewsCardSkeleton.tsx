import React from "react";

const HomeNewsCardSkeleton = () => {
  return (
    <div className="flex xxs:flex-col gap-x-[25px] gap-y-[15px] items-center xxs:items-start border-b border-[#E5E5E5] last:border-0 pb-[26px] last:pb-0 animate-pulse w-full">
      {/* img skeleton */}
      <div className="shrink-0 rounded-[10px] overflow-hidden w-[142px] h-[153px] bg-gray-200 animate-pulse" />

      {/* text skeleton */}
      <div className="w-full">
        {/* infos skeleton */}
        <div className="flex items-center gap-[16px] mb-[9px]">
          <div className="flex items-center gap-[10px] w-[100px]">
            <div className="w-[14px] h-[14px] bg-gray-200 rounded-full shrink-0 animate-pulse" />
            <div className="h-[12px] w-full bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-[10px] w-[90px]">
            <div className="w-[14px] h-[14px] bg-gray-200 rounded-full shrink-0 animate-pulse" />
            <div className="h-[12px] w-full bg-gray-200 rounded animate-pulse" />
          </div>
        </div>

        {/* title skeleton (two lines) */}
        <div className="space-y-[8px] mb-[17px]">
          <div className="h-[20px] w-full bg-gray-300 rounded animate-pulse" />
          <div className="h-[20px] w-4/5 bg-gray-300 rounded animate-pulse" />
        </div>

        {/* date skeleton */}
        <div className="bg-[#ECF0F5]/70 rounded-[10px] w-[65px] h-[55px] overflow-hidden flex flex-col">
          <div className="bg-gray-300 h-1/2 w-full animate-pulse" />
          <div className="bg-gray-200 h-1/2 w-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default HomeNewsCardSkeleton;
