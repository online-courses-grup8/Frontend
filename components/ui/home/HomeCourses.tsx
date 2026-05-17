"use client";

import { useState, useEffect } from "react";
import EmptyState from "@/components/common/myCourse/EmptyState";
import CourseCard from "@/components/common/course/CourseCard";
import CourseCardSkeleton from "@/components/common/course/CourseCardSkeleton";
import { useCourses } from "@/hooks/useCourses";
import { useRecommendedCourses } from "@/hooks/useRecommendedCourses";
import { fetchCategories } from "@/services/category-service";
import { FALLBACK_CATEGORIES } from "@/constants/category-constants";
import { Category } from "@/types/category";

interface HomeCoursesProps {
  accessToken?: string;
  isRecommended?: boolean;
}

const HomeCourses = ({ accessToken, isRecommended = false }: HomeCoursesProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [loadingCategories, setLoadingCategories] = useState<boolean>(true);

  // Fetch 4 courses dynamically from the backend
  const { courses: standardCourses, loading: loadingStandard } = useCourses(4, activeCategory);
  const { courses: recommendedCourses, loading: loadingRecommended } = useRecommendedCourses(
    accessToken || "",
    4
  );

  const courses = isRecommended && accessToken ? recommendedCourses : standardCourses;
  const loading = isRecommended && accessToken ? loadingRecommended : loadingStandard;


  // Fetch dynamic categories from the API on mount
  useEffect(() => {
    const loadCategories = async () => {
      setLoadingCategories(true);
      try {
        const data = await fetchCategories();
        setCategories(data.length > 0 ? data : FALLBACK_CATEGORIES);
      } catch (error) {
        console.error("[HomeCourses] Failed to load categories:", error);
        setCategories(FALLBACK_CATEGORIES);
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, []);

  return (
    <section className="ed-2-courses py-[120px] xl:py-[80px] md:py-[60px]">
      <div className="mx-[9.2%] xxxl:mx-[8.2%] xxl:mx-[3%]">
        {/* section heading */}
        <div className="text-center mb-[21px]">
          <h6 className="ed-section-sub-title">
            {isRecommended ? "Recommended Courses" : "Our Courses"}
          </h6>
          <h2 className="ed-section-title">
            {isRecommended ? "Recommended Courses" : "Edutics Courses"}
          </h2>
        </div>

        {/* Filter Navigation */}
        {!isRecommended && (
          <div className="ed-2-courses-filter-navs flex flex-wrap justify-center gap-[10px] mb-[40px] xs:mb-[30px] pb-[30px] xs:pb-[20px] border-b border-[#002147]/15 mx-[200px] lg:mx-[100px] md:mx-[12px] *:border *:border-edpurple *:rounded-[6px] *:py-[5px] *:px-[10px] *:text-edpurple *:font-medium *:text-[14px]">
            <button
              onClick={() => setActiveCategory("all")}
              className={`transition-all duration-300 ${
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
                onClick={() => setActiveCategory(category.slug)}
                className={`transition-all duration-300 ${
                  activeCategory === category.slug
                    ? "bg-edpurple text-white !text-white font-semibold"
                    : "hover:bg-edpurple hover:text-white"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        {/* course cards */}
        <div className="ed-2-courses-container grid grid-cols-4 xl:grid-cols-3 md:grid-cols-2 xs:grid-cols-1 gap-[30px] xxl:gap-[20px]">
          {loading || (!isRecommended && loadingCategories)
            ? // Render 4 Skeletons while loading
              [...Array(4)].map((_, i) => (
                <CourseCardSkeleton key={`skeleton-${i}`} />
              ))
            : courses.length === 0
            ? // Graceful empty state
              <div className="col-span-4">
                <EmptyState
                  icon="fa-book-open"
                  title={isRecommended ? "No recommended courses yet" : "No courses available"}
                  description={
                    isRecommended
                      ? "You don't have any recommended courses yet. Explore our courses and find the best one for you!"
                      : "No courses are available in this category at the moment. Check back later!"
                  }
                  linkHref="/courses"
                  linkLabel="Explore Courses"
                />
              </div>
            : // Render actual courses once loaded
              courses.map((course, index) => (
                <CourseCard key={course.slug || index} {...course} />
              ))}
        </div>
      </div>
    </section>
  );
};

export default HomeCourses;
