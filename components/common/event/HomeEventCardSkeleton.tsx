const HomeEventCardSkeleton = () => {
  return (
    <div className="bg-edoffwhite rounded-[20px] p-[30px] sm:p-[20px] flex lg:flex-col sm:flex-row xs:flex-col items-center lg:items-start sm:items-center xs:items-start gap-[30px] sm:gap-[20px] animate-pulse w-full">
      {/* img skeleton */}
      <div className="relative shrink-0 w-[215px] h-[203px] bg-gray-200 rounded-[10px]">
        {/* category tag skeleton */}
        <div className="absolute w-[120px] bottom-0 left-[50%] -translate-x-[50%] bg-gray-300 h-[35px] rounded-tr-[8px] rounded-tl-[8px]" />
      </div>

      {/* text skeleton */}
      <div className="w-full">
        {/* time range skeleton */}
        <div className="h-4 w-[100px] bg-gray-200 rounded mb-[10px]" />
        
        {/* title skeleton */}
        <div className="h-6 w-3/4 bg-gray-300 rounded mb-[10px]" />
        
        {/* description skeleton */}
        <div className="space-y-2 mb-[15px]">
          <div className="h-3 w-full bg-gray-200 rounded" />
          <div className="h-3 w-5/6 bg-gray-200 rounded" />
        </div>
        
        {/* read more skeleton */}
        <div className="h-4 w-[80px] bg-gray-300 rounded" />
      </div>
    </div>
  );
};

export default HomeEventCardSkeleton;
