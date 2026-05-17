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

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edutics",
  description: "Edutics - Premium Online Course and Education Platform",
};

export default async function Home() {
  return (
    <main>
      <HomeBanner />
      <HomeCategories />
      <HomeCourses isRecommended={false} />
      <HomeAbout />
      <HomeEvents isMyEvents={false} />
      <HomeCTA />
      <HomeFAQ />
      <HomeInstructors isMyInstructors={false} />
      <HomeTestimonials />
      <HomeStats />
      <HomeCTA2 />
      <HomeNews />
      <HomePartners />
    </main>
  );
}
