// components/common/course/Stat.tsx

interface StatProps {
  icon: string;
  label: string;
  value: number;
}

export default function Stat({ icon, label, value }: StatProps) {
  return (
    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
      <i className={`${icon} text-[#F7941F] text-xl`} />
      <div>
        <p className="text-white text-xl font-bold leading-none">{value}</p>
        <p className="text-gray-400 text-xs mt-0.5">{label}</p>
      </div>
    </div>
  );
}
