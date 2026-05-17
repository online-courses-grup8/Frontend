"use client";

import CourseCard from "@/components/common/course/CourseCard";
import CourseCardSkeleton from "@/components/common/course/CourseCardSkeleton";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import { FALLBACK_CATEGORIES } from "@/constants/category-constants";
import { useCourses } from "@/hooks/useCourses";
import { fetchCategories } from "@/services/category-service";
import { Category } from "@/types/category";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { CategoryFilterNav } from "@/components/common/course/CategoryFilterNav";

const formatCategorySlug = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const CoursesContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category") || undefined;
  const searchQuery = searchParams.get("search") || undefined;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(true);

  // Fetch categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      setLoadingCategories(true);
      try {
        const data = await fetchCategories();
        setCategories(data.length > 0 ? data : FALLBACK_CATEGORIES);
      } catch (error) {
        console.error("[CoursesContent] Failed to load categories:", error);
        setCategories(FALLBACK_CATEGORIES);
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, []);

  const { courses, currentPage, totalPages, setCurrentPage, loading } =
    useCourses(6, categorySlug, searchQuery);

  const activeCategory = categorySlug || "all";

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      router.push("/courses");
    } else {
      router.push(`/courses?category=${slug}`);
    }
  };

  const activeCategoryName = categorySlug
    ? categories.find((c) => c.slug === categorySlug)?.name ||
    formatCategorySlug(categorySlug)
    : undefined;

  let breadcrumbLabel = "Courses";
  if (activeCategoryName && searchQuery) {
    breadcrumbLabel = `Courses - ${activeCategoryName} ("${searchQuery}")`;
  } else if (activeCategoryName) {
    breadcrumbLabel = `Courses - ${activeCategoryName}`;
  } else if (searchQuery) {
    breadcrumbLabel = `Courses - Search: "${searchQuery}"`;
  }

  return (
    <>
      <Breadcrumb Label={breadcrumbLabel} />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Category Filter Navigation */}
          <CategoryFilterNav
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            className="mx-auto max-w-[800px]"
          />

          {/* Search Result Info Header */}
          {searchQuery && (
            <div className="mb-[30px] flex items-center justify-between bg-slate-50 border border-slate-100 rounded-[12px] p-[20px] md:flex-col md:gap-3 md:text-center">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                  Search Results For
                </span>
                <h2 className="text-[20px] font-bold text-edblue font-kanit">
                  &ldquo;{searchQuery}&rdquo;
                  {activeCategoryName && (
                    <span className="text-gray-400 font-normal text-[15px] ml-2">
                      in {activeCategoryName}
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={() => {
                  const params = new URLSearchParams();
                  if (categorySlug) params.append("category", categorySlug);
                  router.push(
                    `/courses${categorySlug ? `?${params.toString()}` : ""}`,
                  );
                }}
                className="flex items-center gap-2 text-xs font-semibold text-edpurple hover:text-edblue transition-colors bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2 rounded-full shadow-sm"
              >
                <i className="fa-solid fa-xmark"></i> Clear Search
              </button>
            </div>
          )}

          {/* Unified Grid Container */}
          <div className="grid grid-cols-3 md:grid-cols-1 sm:grid-cols-1 gap-[30px] lg:gap-[20px]">
            {loading ? (
              // Render 6 Skeletons while loading
              [...Array(6)].map((_, i) => (
                <CourseCardSkeleton key={`skeleton-${i}`} />
              ))
            ) : courses.length === 0 ? (
              <div className="col-span-3 text-center py-[60px] bg-slate-50 rounded-[20px] border border-dashed border-gray-200">
                <i className="fa-solid fa-magnifying-glass text-gray-300 text-5xl mb-4 block animate-bounce"></i>
                <h3 className="text-[20px] font-semibold text-edblue mb-1">
                  No Courses Found
                </h3>
                <p className="text-[#808080] max-w-[400px] mx-auto text-sm">
                  {searchQuery
                    ? `We couldn't find any courses matching "${searchQuery}"${activeCategoryName ? ` in the ${activeCategoryName} category` : ""}. Try a different search term!`
                    : "We couldn't find any courses in this category at the moment. Try selecting another category!"}
                </p>
              </div>
            ) : (
              // Render actual courses once loaded
              courses.map((course) => (
                <CourseCard key={course.slug} {...course} />
              ))
            )}
          </div>

          {/* Hide pagination or show a skeleton version while loading to prevent jumps */}
          {!loading && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </>
  );
};

export const CoursesPageSkeleton = () => {
  return (
    <>
      <Breadcrumb Label="Courses" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          {/* Skeleton filter buttons */}
          <div className="flex flex-wrap justify-center gap-[10px] mb-[40px] pb-[30px] border-b border-[#002147]/15">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-[100px] h-[36px] bg-gray-200 rounded-[6px] animate-pulse"
              />
            ))}
          </div>
          <div className="grid grid-cols-3 md:grid-cols-2 xxs:grid-cols-1 gap-[30px] lg:gap-[20px]">
            {[...Array(6)].map((_, i) => (
              <CourseCardSkeleton key={`skeleton-${i}`} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
