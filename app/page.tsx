import HomeBanner from "@/components/ui/home/HomeBanner";
import HomeCategories from "@/components/ui/home/HomeCategories";
import HomeCourses from "@/components/ui/home/HomeCourses";
import HomeAbout from "@/components/ui/home/HomeAbout";
import HomeEvents from "@/components/ui/home/HomeEvents";
import HomeCTA from "@/components/ui/home/HomeCTA";
import HomeFAQ from "@/components/ui/home/HomeFAQ";
import HomeInstructors from "@/components/ui/home/HomeInstructors";
import HomeTestimonials from "@/components/ui/home/HomeTestimonials";
import HomeStats from "@/components/ui/home/HomeStats";
import HomeCTA2 from "@/components/ui/home/HomeCTA2";
import HomeNews from "@/components/ui/home/HomeNews";
import HomePartners from "@/components/ui/home/HomePartners";

export default function Home() {
  return (
    <main>
      <HomeBanner />
      <HomeCategories />
      <HomeCourses />
      <HomeAbout />
      <HomeEvents />
      <HomeCTA />
      <HomeFAQ />
      <HomeInstructors />
      <HomeTestimonials />
      <HomeStats />
      <HomeCTA2 />
      <HomeNews />
      <HomePartners />
    </main>
  );
}
