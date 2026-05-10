"use client";

import { useState } from "react";

interface AccordionItemProps {
  question: string;
  answer: string;
}

const AccordionItem = ({ question, answer }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`ed-single-accordion-item bg-white border border-[#E5E5E5] rounded-[8px] py-[24px] xs:py-[15px] px-[30px] xs:px-[20px] ${isOpen ? "open" : ""}`}
    >
      <div
        className="ed-single-accordion-item__header flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="ed-single-accordion-item__title font-semibold text-[20px] text-etBlack">
          {question}
        </h3>
        <span className="text-[15px]">
          <i
            className={
              "fa-solid fa-angles-right transition-transform duration-300 "
            }
          ></i>
        </span>
      </div>

      {/* Logic to show/hide body based on state */}
      <div className="ed-single-accordion-item__body mt-[15px]">
        <p className="font-light text-[16px] text-etGray">{answer}</p>
      </div>
    </div>
  );
};

export default AccordionItem;
