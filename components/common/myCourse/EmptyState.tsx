// components/common/course/EmptyState.tsx

import Link from "next/link";

interface EmptyStateProps {
  icon?: string;
  title?: string;
  description?: string;
  linkHref?: string;
  linkLabel?: string;
}

export default function EmptyState({
  icon = "fa-book-open",
  title = "No courses yet",
  description = "You haven't enrolled in any courses. Browse our catalog and start learning today!",
  linkHref = "/courses",
  linkLabel = "Browse Courses",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
      <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center shadow-inner">
        <i className={`fa-solid ${icon} text-4xl text-[#5B3AEE]`} />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-500 max-w-md">
        {description}
      </p>
      <Link
        href={linkHref}
        id="browse-courses-btn"
        className="inline-block bg-gradient-to-r from-[#241442] to-[#5B3AEE] text-white font-semibold px-8 py-3 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        {linkLabel}
      </Link>
    </div>
  );
}

