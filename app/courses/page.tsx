"use client";

import { Suspense } from "react";
import { CoursesContent, CoursesPageSkeleton } from "@/components/common/course/CoursesContent";

const page = () => {
  return (
    <main>
      <Suspense fallback={<CoursesPageSkeleton />}>
        <CoursesContent />
      </Suspense>
    </main>
  );
};

export default page;
