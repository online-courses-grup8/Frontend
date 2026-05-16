import Image from "next/image";
import { Lesson } from "@/types/CourseDetails/CurriculumTab";
import { getAssetPath } from "@/lib/assets";
import { useState } from "react";
import VideoModal from "../course/VideoModal";

const LessonRow = ({
  title,
  duration,
  isLocked,
  isDone,
  isPreview,
  videoUrl,
}: Lesson) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const LessonPurpleSvg = getAssetPath("icon", "lesson-purple.svg");
  const DoneSvg = getAssetPath("icon", "checkmark.svg");
  const LockSvg = getAssetPath("icon", "lock.svg");
  return (
    <>
      <div className="px-[16px] py-[14px] flex flex-wrap gap-[10px] items-center justify-between bg-edpurple/[6%] rounded-[8px]">
        {/* Left Side */}
        <div className="flex items-center gap-[10px]">
          <span>
            <Image src={LessonPurpleSvg} alt="icon" width={20} height={20} />
          </span>
          <span className="text-edblue">{title}</span>
        </div>

        {/* Right Side - Conditional Rendering */}
        <div className="flex items-center gap-[10px]">
          {/* Preview Badge */}
          {isPreview && (
            <button 
              className="text-[10px] bg-edpurple rounded-[2px] text-white px-[8px] py-[2.5px] hover:bg-edblue transition-colors cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                if (videoUrl) setIsVideoModalOpen(true);
              }}
            >
              Preview
            </button>
          )}

          {isDone ? (
            <span className="icon">
              <Image src={DoneSvg} alt="done" width={14} height={14} />
            </span>
          ) : (
            <>
              {duration && (
                <button className="text-[10px] bg-edyellow rounded-[2px] text-white px-[8px] py-[2.5px]">
                  {duration}
                </button>
              )}
              {isLocked && !isPreview && (
                <span className="icon">
                  <Image src={LockSvg} alt="locked" width={14} height={14} />
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {videoUrl && (
        <VideoModal 
          isOpen={isVideoModalOpen} 
          onClose={() => setIsVideoModalOpen(false)} 
          videoUrl={videoUrl} 
        />
      )}
    </>
  );
};

export default LessonRow;
