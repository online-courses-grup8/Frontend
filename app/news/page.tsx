"use client";

import NewsCard from "@/components/common/news/NewsCard";
import NewsCardSkeleton from "@/components/common/news/NewsCardSkeleton";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import { useNews } from "@/hooks/useNews";

const NewsPage = () => {
  const { news, currentPage, totalPages, setCurrentPage, loading } = useNews(6);

  return (
    <>
      <Breadcrumb Label="News" />
      <div className="ed-event-details-content py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <div className="grid grid-cols-3 md:grid-cols-1 xs:grid-cols-1 gap-[30px] lg:gap-[15px]">
            {loading ? (
              /* Show a fixed number of skeletons while loading (e.g., 6 or 3) */
              Array.from({ length: 6 }).map((_, index) => (
                <NewsCardSkeleton key={index} />
              ))
            ) : news.length > 0 ? (
              /* Show the actual news once loading is finished */
              news.map((item, index) => <NewsCard key={index} {...item} />)
            ) : (
              /* Show empty state if not loading and no news exists */
              <p className="text-center col-span-full">
                No news articles found.
              </p>
            )}
          </div>

          {/* Only show pagination if not loading and news exists */}
          {!loading && news.length > 0 && (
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

export default NewsPage;
