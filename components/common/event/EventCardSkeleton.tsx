const EventCardSkeleton = () => {
  return (
    <div className="bg-white flex lg:flex-col items-start gap-x-[20px] gap-y-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-[20px] p-[30px] xxs:p-[20px] animate-pulse">
      {/* Date Badge Skeleton */}
      <div className="bg-gray-200 rounded-[10px] inline-block overflow-hidden shrink-0">
        <div className="bg-gray-300 w-[100px] h-[44px] rounded-[10px]" />
        <div className="p-[10px] space-y-1">
          <div className="h-4 w-8 bg-gray-300 rounded mx-auto" />
          <div className="h-4 w-12 bg-gray-300 rounded mx-auto" />
        </div>
      </div>

      {/* Text Content Skeleton */}
      <div className="w-full">
        {/* Title */}
        <div className="h-6 w-3/4 bg-gray-200 rounded mb-[10px]" />
        
        {/* Time Range */}
        <div className="h-4 w-1/4 bg-gray-100 rounded mb-[15px]" />
        
        {/* Description */}
        <div className="border-t border-gray-100 pt-[17px] mt-[10px] space-y-2">
          <div className="h-3 w-full bg-gray-50 rounded" />
          <div className="h-3 w-5/6 bg-gray-50 rounded" />
        </div>
      </div>
    </div>
  );
};

export default EventCardSkeleton;
