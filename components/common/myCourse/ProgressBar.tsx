// components/common/course/ProgressBar.tsx

interface ProgressBarProps {
  value: number;
}

export default function ProgressBar({ value }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full mt-4">
      {" "}
      <div className="w-full bg-[#E5E5E5] rounded-full h-1.5">
        <div
          className="bg-gradient-to-r from-[#5b3aee] to-[#241442] h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {/* Text Section with Bottom Space */}
      <div className="mt-2 mb-1">
        <span className="text-[14px] font-medium text-[#43435c]">
          %{value} completed
        </span>
      </div>
    </div>
  );
}
