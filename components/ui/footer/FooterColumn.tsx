import { getAssetPath } from "@/lib/assets";
import { FooterColumnProps } from "@/types/footer/FooterColumn";
import React from "react";

// Bileşenin alacağı verilerin tipini tanımlıyoruz

const FooterColumn = ({ title, links }: FooterColumnProps) => {
  // Ortak stilleri burada tutabiliriz
  const headerStyle =
    "font-semibold text-[18px] pb-[15px] mb-[30px] relative before:absolute before:bottom-0 before:left-0 before:h-[1.5px] before:w-[20px] before:bg-edyellow after:absolute after:bottom-0 after:left-[30px] after:h-[1.5px] after:w-[63px] after:bg-white";
  const linkStyle =
    "flex items-center gap-[10px] opacity-80 hover:opacity-100 hover:text-edyellow transition-all";
  const img = getAssetPath("icon", "double-arrow.svg");
  return (
    <div className="min-w-[150px]">
      <h6 className={headerStyle}>{title}</h6>
      <div className="flex flex-col space-y-[18px]">
        {links.map((link, index) => (
          <a key={index} href={link.href} className={linkStyle}>
            <img src={img} alt="icon" />
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default FooterColumn;
