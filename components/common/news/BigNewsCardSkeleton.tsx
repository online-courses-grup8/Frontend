import React from "react";

const BigNewsCardSkeleton = () => {
  return (
    <div className="rounded-[20px] bg-edoffwhite overflow-hidden animate-pulse w-full">
      {/* img skeleton */}
      <div className="relative w-full aspect-[570/290] bg-gray-200">
        {/* date badge skeleton */}
        <div className="absolute top-[30px] left-[30px] bg-[#ECF0F5]/70 rounded-[10px] w-[50px] h-[55px] overflow-hidden flex flex-col">
          <div className="bg-gray-300 h-1/2 w-full animate-pulse" />
          <div className="bg-gray-200 h-1/2 w-full animate-pulse" />
        </div>
      </div>

      {/* text skeleton */}
      <div className="px-[30px] xxs:px-[20px] py-[22px] pt-[27px]">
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
        <div className="space-y-[8px]">
          <div className="h-[20px] w-full bg-gray-300 rounded animate-pulse" />
          <div className="h-[20px] w-2/3 bg-gray-300 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default BigNewsCardSkeleton;
