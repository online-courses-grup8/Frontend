import Image from "next/image";
import { Lesson } from "@/types/CourseDetails/CurriculumTab";
import { getAssetPath } from "@/lib/assets";
import { useState, useEffect } from "react";
import VideoModal from "../course/VideoModal";
import { useSession } from "next-auth/react";
import { completeLesson } from "@/services/my-courses-service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface ExtendedLesson extends Lesson {
  courseSlug?: string;
  onRefresh?: () => Promise<void>;
}

const LessonRow = ({
  id,
  title,
  duration,
  isLocked,
  isDone,
  isPreview,
  videoUrl,
  courseSlug,
  onRefresh,
}: ExtendedLesson) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [completionMessage, setCompletionMessage] = useState<string | null>(null);

  const LessonPurpleSvg = getAssetPath("icon", "lesson-purple.svg");
  const DoneSvg = getAssetPath("icon", "checkmark.svg");
  const LockSvg = getAssetPath("icon", "lock.svg");

  // Show toast when modal closes if we have a message and refresh data
  useEffect(() => {
    console.log("[LessonRow] Effect checked:", { isVideoModalOpen, hasMessage: !!completionMessage });
    
    if (!isVideoModalOpen && completionMessage) {
      console.log("[LessonRow] Condition met! Showing toast and refreshing.");
      toast.success(completionMessage);
      setCompletionMessage(null);
      
      if (onRefresh) {
        onRefresh();
      }
      router.refresh();
    }
  }, [isVideoModalOpen, completionMessage, onRefresh, router]);

  const handlePreviewClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoUrl) return;

    console.log("[LessonRow] Opening video modal and starting completion request...");
    setIsVideoModalOpen(true);

    if (session?.user?.accessToken && courseSlug) {
      try {
        const response = await completeLesson(
          session.user.accessToken,
          courseSlug,
          id
        );
        console.log("[LessonRow] API Response:", response);
        if (response?.message) {
          setCompletionMessage(response.message);
        } else {
          console.warn("[LessonRow] API success but no message in response.");
          // Fallback if message is missing but request succeeded
          setCompletionMessage("Lesson marked as complete");
        }
      } catch (error) {
        console.error("[LessonRow] API Error:", error);
      }
    }
  };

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
              onClick={handlePreviewClick}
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
