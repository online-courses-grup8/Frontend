import React from "react";

export interface EventInfoItem {
  label: string;
  value: string;
  icon: string;
}

interface EventInfoListProps {
  details: EventInfoItem[];
}

const EventInfoList: React.FC<EventInfoListProps> = ({ details }) => {
  return (
    <ul className="mb-[30px]">
      {details.map((item, idx) => (
        <li
          key={idx}
          className="py-[15px] flex flex-wrap gap-[10px] items-center justify-between border-t border-[#e5e5e5] last:border-b"
        >
          <span className="flex items-center gap-[5px] font-semibold text-edblue">
            <span className="icon">
              <img src={item.icon} alt="icon" />
            </span>
            <span>{item.label}:</span>
          </span>
          <span className="text-[15px] text-edgray text-right max-w-[180px]">
            {item.value}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default EventInfoList;
