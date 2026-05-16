"use client";

import Link from "next/link";
import { useNews } from "@/hooks/useNews";
import BigNewsCard from "@/components/common/news/BigNewsCard";
import BigNewsCardSkeleton from "@/components/common/news/BigNewsCardSkeleton";
import HomeNewsCard from "@/components/common/news/HomeNewsCard";
import HomeNewsCardSkeleton from "@/components/common/news/HomeNewsCardSkeleton";

const HomeNews = () => {
  const { news, loading } = useNews(3);

  const bigNews = news.length > 0 ? news[0] : null;
  const smallNews = news.slice(1);

  return (
    <section className="pt-[120px] xl:pt-[80px] md:pt-[60px]">
      <div className="mx-[19.7%] xxxl:mx-[14.7%] xxl:mx-[9.7%] xl:mx-[3.2%] md:mx-[15px]">
        {/* heading */}
        <div className="flex flex-wrap items-end justify-between mb-[60px] lg:mb-[40px] gap-[15px]">
          {/* left */}
          <div className="max-w-[35%] md:max-w-[40%] sm:max-w-none">
            <h6 className="ed-section-sub-title before:content-['']">
              latest news
            </h6>
            <h2 className="ed-section-title">our latest news & blog </h2>
          </div>

          {/* right */}
          <Link
            href="/news"
            className="ed-btn !h-[56px] gap-[10px] border border-[#E5E5E5] !bg-transparent !text-edpurple hover:!bg-edpurple hover:!border-edpurple hover:!text-white transition-colors"
          >
            View all blog{" "}
            <span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </span>
          </Link>
        </div>

        {/* news cards */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-1 gap-[30px]">
            {/* Big News Skeleton */}
            <BigNewsCardSkeleton />

            {/* Small News Skeleton Container */}
            <div className="bg-edoffwhite rounded-[20px] p-[30px] xxs:p-[20px] space-y-[26px]">
              <HomeNewsCardSkeleton />
              <HomeNewsCardSkeleton />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-1 gap-[30px]">
            {/* news big card */}
            {bigNews && <BigNewsCard {...bigNews} />}

            {/* right / news small cards */}
            {smallNews.length > 0 && (
              <div className="bg-edoffwhite rounded-[20px] p-[30px] xxs:p-[20px] space-y-[26px]">
                {smallNews.map((item, index) => (
                  <HomeNewsCard key={index} {...item} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeNews;

