import { auth } from "@/auth";
import HomeAbout from "@/components/ui/home/HomeAbout";
import HomeBanner from "@/components/ui/home/HomeBanner";
import HomeCategories from "@/components/ui/home/HomeCategories";
import HomeCourses from "@/components/ui/home/HomeCourses";
import HomeCTA from "@/components/ui/home/HomeCTA";
import HomeCTA2 from "@/components/ui/home/HomeCTA2";
import HomeEvents from "@/components/ui/home/HomeEvents";
import HomeFAQ from "@/components/ui/home/HomeFAQ";
import HomeInstructors from "@/components/ui/home/HomeInstructors";
import HomeNews from "@/components/ui/home/HomeNews";
import HomePartners from "@/components/ui/home/HomePartners";
import HomeStats from "@/components/ui/home/HomeStats";
import HomeTestimonials from "@/components/ui/home/HomeTestimonials";

export default async function Home() {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const accessToken = session?.user?.accessToken;

  return (
    <main>
      <HomeBanner />
      <HomeCategories />
      <HomeCourses accessToken={accessToken} isRecommended={isLoggedIn} />
      <HomeAbout />
      <HomeEvents accessToken={accessToken} isMyEvents={isLoggedIn} />
      <HomeCTA />
      <HomeFAQ />
      <HomeInstructors accessToken={accessToken} isMyInstructors={isLoggedIn} />
      <HomeTestimonials />
      <HomeStats />
      <HomeCTA2 />
      <HomeNews />
      <HomePartners />
    </main>
  );
}
