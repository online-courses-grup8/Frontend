"use client";
import React from "react";
import { MoveLeft, MoveRight } from "lucide-react";
import { PaginationProps } from "@/types/PaginationProps";

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center gap-[20px] pt-[60px] justify-center text-[16px]">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`transition-colors duration-300 ${
          currentPage === 1
            ? "text-gray-300 cursor-not-allowed"
            : "hover:text-edpurple text-etBlack"
        }`}
      >
        <MoveLeft size={20} />
      </button>

      <div className="flex gap-[10px] items-center">
        {[...Array(totalPages)].map((_, index) => {
          const pageNum = index + 1;
          const isActive = currentPage === pageNum;

          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`border rounded-full w-[50px] h-[50px] flex items-center justify-center transition-all duration-300 
                ${
                  isActive
                    ? "bg-edpurple border-edpurple text-white"
                    : "border-[#d9d9d9] text-etBlack hover:bg-edpurple hover:border-edpurple hover:text-white"
                }`}
            >
              {pageNum.toString().padStart(2, "0")}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`transition-colors duration-300 ${
          currentPage === totalPages
            ? "text-gray-300 cursor-not-allowed"
            : "hover:text-edpurple text-etBlack"
        }`}
      >
        <MoveRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
