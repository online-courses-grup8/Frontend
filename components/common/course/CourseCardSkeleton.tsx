import React from "react";

const CourseCardSkeleton: React.FC = () => {
  return (
    <div className="ed-2-single-course border border-[#e5e5e5] rounded-[10px] p-[20px] animate-pulse">
      {/* 1. Top Section Skeleton: Image Area */}
      <div className="relative w-full h-[200px] bg-gray-200 rounded-[8px] mb-[15px]"></div>

      {/* 2. Middle Section Skeleton: Content */}
      <div className="space-y-4">
        {/* Level and Price row */}
        <div className="flex justify-between items-center">
          <div className="h-4 w-16 bg-gray-200 rounded"></div>
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
        </div>

        {/* Title Lines */}
        <div className="space-y-2">
          <div className="h-5 w-full bg-gray-300 rounded"></div>
          <div className="h-5 w-2/3 bg-gray-300 rounded"></div>
        </div>

        {/* Stats (Students/Lessons) */}
        <div className="flex gap-4 pt-2">
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Divider if your design has one */}
      <div className="my-4 border-t border-gray-100"></div>

      {/* 3. Bottom Section Skeleton: Author & Rating */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Author Avatar */}
          <div className="h-8 w-8 rounded-full bg-gray-200"></div>
          {/* Author Name */}
          <div className="h-3 w-24 bg-gray-200 rounded"></div>
        </div>
        {/* Rating */}
        <div className="h-3 w-12 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default CourseCardSkeleton;
