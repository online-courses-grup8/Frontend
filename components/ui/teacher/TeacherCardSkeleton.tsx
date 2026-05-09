// components/ui/teacher/TeacherCardSkeleton.tsx

const TeacherCardSkeleton = () => {
  return (
    <div className="ed-teacher">
      {/* Image Container */}
      <div className="ed-teacher__img rounded-[16px] overflow-hidden">
        <div className="w-full aspect-[370/375] bg-gray-200 animate-pulse" />
      </div>

      {/* Text & Socials Container */}
      <div className="ed-teacher__txt bg-white relative z-[1] mx-[25px] lg:mx-[20px] md:mx-[15px] xs:mx-[5px] -mt-[44px] md:-mt-[15px] xs:mt-0 rounded-[16px] shadow-[0_4px_60px_rgba(18,96,254,0.12)] px-[25px] xl:px-[20px] md:px-[15px] pb-[30px] lg:pb-[25px] md:pb-[20px] before:w-full before:absolute before:-z-[1] before:h-full before:bg-white before:left-0 before:rounded-[16px] before:-top-[33px] before:skew-y-[4deg]">
        {/* Share Icon Placeholder */}
        <div className="absolute right-[20px] -top-[43px]">
          <div className="w-[36px] aspect-square rounded-full bg-gray-300 animate-pulse" />
        </div>

        {/* Name & Role */}
        <div className="pt-[10px] space-y-[10px]">
          <div className="h-[22px] w-2/3 bg-gray-200 rounded-md animate-pulse" />
          <div className="h-[18px] w-1/3 bg-gray-100 rounded-md animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default TeacherCardSkeleton;
