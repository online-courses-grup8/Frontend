const TicketCardSkeleton = () => {
  return (
    <div className="bg-white animate-pulse flex lg:flex-col items-start gap-x-[20px] gap-y-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-[20px] p-[30px] xxs:p-[20px]">
      {/* Date Badge Skeleton */}
      <div className="bg-gray-200 rounded-[10px] w-[100px] h-[120px] shrink-0" />

      {/* Text Content Skeleton */}
      <div className="w-full">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4" />
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-6" />
        
        <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
          <div className="h-4 bg-gray-200 rounded w-20" />
          <div className="h-8 bg-gray-200 rounded w-28" />
        </div>
      </div>
    </div>
  );
};

export default TicketCardSkeleton;
