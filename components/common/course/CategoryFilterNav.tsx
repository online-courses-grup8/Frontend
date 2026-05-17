"use client";

import { Category } from "@/types/category";

interface CategoryFilterNavProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
  className?: string;
}

export const CategoryFilterNav = ({
  categories,
  activeCategory,
  onCategoryChange,
  className = "mx-[200px] lg:mx-[100px] md:mx-[12px]",
}: CategoryFilterNavProps) => {
  return (
    <div
      className={`ed-2-courses-filter-navs flex flex-wrap justify-center gap-[10px] mb-[40px] xs:mb-[30px] pb-[30px] xs:pb-[20px] border-b border-[#002147]/15 *:border *:border-edpurple *:rounded-[6px] *:py-[5px] *:px-[10px] *:text-edpurple *:font-medium *:text-[14px] ${className}`}
    >
      <button
        onClick={() => onCategoryChange("all")}
        className={`transition-all duration-300 cursor-pointer ${
          activeCategory === "all"
            ? "bg-edpurple text-white !text-white font-semibold"
            : "hover:bg-edpurple hover:text-white"
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.slug)}
          className={`transition-all duration-300 cursor-pointer ${
            activeCategory === category.slug
              ? "bg-edpurple text-white !text-white font-semibold"
              : "hover:bg-edpurple hover:text-white"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};
