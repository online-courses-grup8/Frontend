/**
 * /app/my-courses/page.tsx — Protected Server Component
 *
 * Protection layer:
 *   middleware.ts already redirects unauthenticated visitors to /login
 *   before this component ever renders.  The `auth()` call below is a
 *   *second safety net* — it guarantees the component never accidentally
 *   receives a null session even if the middleware config changes later.
 */
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import EnrolledCourseList from "@/components/common/myCourse/EnrolledCourseList";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "My Courses | Online Course Platform",
  description: "View and continue your enrolled courses.",
};

export default async function MyCoursesPage() {
  /**
   * SERVER-SIDE AUTH CHECK (second safety net after middleware).
   *
   * `auth()` reads the encrypted NextAuth session cookie.
   * If there's no valid session the function returns null and we
   * redirect manually.
   */
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  console.log(session);
  return (
    <main>
      <Breadcrumb Label="My Courses" />
      <div className="py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <EnrolledCourseList accessToken={session.user.accessToken} />
        </div>
      </div>
    </main>
  );
}
