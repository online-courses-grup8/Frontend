import Link from "next/link";
import { Category } from "@/types/category";
import { getCategoryTheme } from "@/lib/category-helpers";

interface HomeCategoryCardProps {
  category: Category;
  index: number;
}

export const HomeCategoryCard = ({ category, index }: HomeCategoryCardProps) => {
  const theme = getCategoryTheme(category.slug, index);

  return (
    <Link
      href={`/courses?category=${category.slug}`}
      className={`border border-[#e5e5e5] rounded-[10px] py-[16px] px-[20px] flex sm:flex-col items-center sm:items-start gap-y-[15px] gap-x-[20px] transition-all duration-300 ${theme.hoverBg} ${theme.hoverBorder} group`}
    >
      {/* icon wrapper */}
      <div className={`shrink-0 w-[84px] sm:w-[64px] aspect-square rounded-full p-[14px] duration-[400ms] flex items-center justify-center ${theme.iconBg} group-hover:bg-white`}>
        {theme.defaultSvg(theme.hoverFill)}
      </div>

      {/* text label */}
      <div>
        <h5 className="font-semibold text-[20px] text-edblue duration-[400ms] group-hover:text-white line-clamp-1">
          {category.name}
        </h5>
        <h6 className="text-[#808080] duration-[400ms] group-hover:text-white">
          {category.course_count} {category.course_count === 1 ? "Course" : "Courses"}
        </h6>
      </div>
    </Link>
  );
};
