import { SocialShareProps } from "@/types/SocialShare";
import Link from "next/link";
import React from "react";

const SocialShare: React.FC<SocialShareProps> = ({
  label,
  data,
  hoverColour,
  labelFont = "text-black",
  iconColour = "text-[#757277]", // Default fallback
}) => {
  return (
    <div className="flex gap-[28px] items-center justify-center mt-[22px]">
      <h6 className={`font-semibold text-[16px] ${labelFont}`}>{label}</h6>{" "}
      <div className="flex gap-[15px] text-[16px]">
        {data.map((social, index) => (
          <Link
            key={index}
            href={social.href}
            className={`${iconColour} hover:${hoverColour} transition-colors`}
          >
            <i className={`fa-brands ${social.icon}`}></i>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SocialShare;
