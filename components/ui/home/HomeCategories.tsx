import { fetchCategories } from "@/services/category-service";
import { FALLBACK_CATEGORIES } from "@/constants/category-constants";
import { HomeCategoryCard } from "./HomeCategoryCard";

const HomeCategories = async () => {
  // Fetch dynamic categories directly on the server (RSC advantage)
  const apiCategories = await fetchCategories();
  
  // Use API categories if available; otherwise gracefully degrade to fallback cards
  const categories = apiCategories.length > 0 ? apiCategories : FALLBACK_CATEGORIES;

  return (
    <div className="ed-2-categories -mt-[98px] relative z-[2]">
      <div className="mx-[15.8%] xxxl:mx-[9.8%] xxl:mx-[3.5%] bg-white p-[40px] sm:p-[30px] xxs:p-[20px] rounded-[20px] shadow-[0_4px_25px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-4 xl:grid-cols-3 md:grid-cols-2 xxs:grid-cols-1 gap-[20px]">
          {categories.map((category, index) => (
            <HomeCategoryCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeCategories;
