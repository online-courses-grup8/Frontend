import React from "react";

const FaqSkeleton = () => {
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-[8px] py-[24px] xs:py-[15px] px-[30px] xs:px-[20px]">
      <div className="flex items-center justify-between">
        {/* Skeleton for Question Title */}
        <div className="h-[28px] w-3/4 bg-gray-200 rounded animate-pulse"></div>
        
        {/* Skeleton for Icon */}
        <div className="h-[15px] w-[15px] bg-gray-200 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default FaqSkeleton;
