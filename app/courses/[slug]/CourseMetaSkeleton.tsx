export default function CourseMetaSkeleton() {
  return (
    <div className="border-b border-[#E5E5E5] pb-[25px] flex xs:flex-wrap items-center gap-[60px] lg:gap-[40px] xs:gap-[20px] mb-[34px] animate-pulse">
      {/* Instructor skeleton */}
      <div className="flex items-center gap-[10px] pl-0">
        <div className="w-[52px] h-[52px] rounded-full bg-gray-200" />
        <div className="space-y-[6px]">
          <div className="h-[14px] w-[80px] bg-gray-200 rounded" />
          <div className="h-[12px] w-[50px] bg-gray-200 rounded" />
        </div>
      </div>

      {/* Category skeleton */}
      <div className="flex items-center gap-[10px] border-l border-[#CDCDCD] pl-[10px]">
        <div className="space-y-[6px]">
          <div className="h-[14px] w-[70px] bg-gray-200 rounded" />
          <div className="h-[12px] w-[90px] bg-gray-200 rounded" />
        </div>
      </div>

      {/* Rating skeleton */}
      <div className="flex items-center gap-[10px] border-l border-[#CDCDCD] pl-[10px]">
        <div className="space-y-[6px]">
          <div className="h-[14px] w-[55px] bg-gray-200 rounded" />
          <div className="h-[12px] w-[80px] bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}
