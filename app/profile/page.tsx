/**
 * /app/profile/page.tsx — Protected Server Component
 *
 * Protection layer:
 *   middleware.ts already redirects unauthenticated visitors to /login
 *   before this component ever renders.  The `auth()` call below is a
 *   *second safety net* — it guarantees the component never accidentally
 *   receives a null session even if the middleware config changes later.
 */
import { auth } from "@/auth";
import ProfileContent from "@/components/common/profile/ProfileContent";
import { fetchProfile } from "@/services/profile-service";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "My Profile | Online Course Platform",
  description:
    "Update your account details, change your password, and manage your profile.",
};

export default async function ProfilePage() {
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

  const accessToken = (session.user as any).accessToken as string;

  // Fetch the full profile from the backend — always fresh (no-store cache)
  const profile = await fetchProfile(accessToken);

  return (
    <main>
      <div className="pt-[120px]  pb-[20px] bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100 xl:py-[80px] md:py-[60px]">
        <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px]">
          <ProfileContent initialProfile={profile} />
        </div>
      </div>
    </main>
  );
}
