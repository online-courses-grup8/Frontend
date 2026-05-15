// components/common/course/EmptyState.tsx

import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
      <div className="w-24 h-24 rounded-full bg-orange-50 flex items-center justify-center shadow-inner">
        <i className="fa-solid fa-book-open text-4xl text-[#5B3AEE]" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">No courses yet</h2>
      <p className="text-gray-500 max-w-md">
        You haven't enrolled in any courses. Browse our catalog and start
        learning today!
      </p>
      <Link
        href="/courses"
        id="browse-courses-btn"
        className="inline-block bg-gradient-to-r from-[#241442] to-[#5B3AEE] text-white font-semibold px-8 py-3 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        Browse Courses
      </Link>
    </div>
  );
}
