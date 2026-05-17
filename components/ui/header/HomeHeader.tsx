"use client";
import CartDrawer from "@/components/common/payment/PaymentSideBar";
import { NavItems } from "@/constants/header/BottomBarData";
import { useCart } from "@/hooks/useCart";
import { getAssetPath } from "@/lib/assets";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchCategories } from "@/services/category-service";
import { fetchCourses } from "@/services/course-service";
import { FALLBACK_CATEGORIES } from "@/constants/category-constants";
import { Category } from "@/types/category";
import NavLink from "./NavLink";
import UserAccountDropdown from "./UserAccountDropdown";

interface HomeHeaderProps {
  isMobile: boolean;
  isSticky: boolean;
  openSidebar: (e: React.MouseEvent) => void;
}

export default function HomeHeader({
  isMobile,
  isSticky,
  openSidebar,
}: HomeHeaderProps) {
  const router = useRouter();
  const logoLight = getAssetPath("img", "logo-light.png");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = useCart();
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;

  const [searchVal, setSearchVal] = useState("");
  const [categoryVal, setCategoryVal] = useState("none");
  const [categories, setCategories] = useState<Category[]>([]);

  // Load real categories dynamically on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data.length > 0 ? data : FALLBACK_CATEGORIES);
      } catch (error) {
        console.error("[HomeHeader] Failed to load categories:", error);
        setCategories(FALLBACK_CATEGORIES);
      }
    };
    loadCategories();
  }, []);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;

    try {
      // Fetch all courses (using a high limit like 100 to get everything)
      const data = await fetchCourses(1, 100, categoryVal !== "none" ? categoryVal : undefined);
      const query = searchVal.toLowerCase().trim();

      // Find a course that matches the query in its title
      const matchedCourse = data.results.find((c) =>
        c.title.toLowerCase().includes(query)
      );

      if (matchedCourse) {
        // Redirect directly to the course detail page (e.g. /courses/sql-veri-tabani-temelleri)
        router.push(`/courses/${matchedCourse.slug}`);
      } else {
        // Fallback: Go to listing page with search query to show empty state/no match info
        const params = new URLSearchParams();
        params.append("search", searchVal.trim());
        if (categoryVal !== "none") params.append("category", categoryVal);
        router.push(`/courses?${params.toString()}`);
      }
    } catch (error) {
      console.error("[HomeHeader] Search redirect failed:", error);
      const params = new URLSearchParams();
      params.append("search", searchVal.trim());
      if (categoryVal !== "none") params.append("category", categoryVal);
      router.push(`/courses?${params.toString()}`);
    }
  };

  return (
    <>
      <header
        className={`bg-edblue ed-header--2 relative z-[2] xxxxl:px-[6.5%] xxxl:px-[1%] lg:px-[15px] py-[25px] xxs:py-[16px] flex items-center justify-between to-be-fixed ${isSticky ? "ed-sticky" : ""}`}
      >
        {/* Logo */}
        <div className="logo xxs:max-w-[40%]">
          <Link href="/">
            <Image
              src={logoLight}
              alt="logo"
              width={173}
              height={50}
              className="logo object-contain"
              priority
            />
          </Link>
        </div>

        <div className="flex lg:items-center lg:gap-[30px]">
          <div className="flex lg:flex-col items-center gap-[60px] xxl:gap-[25px] xl:gap-[30px] md:gap-y-[15px]">
            {/* Search form */}
            {!isMobile && (
              <form
                onSubmit={handleSearchSubmit}
                className="to-go-to-sidebar-in-mobile max-w-[455px] xxl:max-w-[395px] lg:max-w-[95%] lg:mx-auto border border-white/20 lg:border-black/20 rounded-[6px] overflow-hidden h-[60px] flex xl:hidden lg:flex lg:my-[10px]"
              >
                <div className="relative flex items-center border-r border-white/20 h-full">
                  {/* Hamburger Icon on the left */}
                  <span className="absolute left-[22px] pointer-events-none flex items-center text-white lg:text-edblue">
                    <svg
                      width="17"
                      height="12"
                      viewBox="0 0 17 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0.75 1.5H16.25M0.75 6H16.25M0.75 10.5H16.25"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <select
                    name="category"
                    id="ed-2-search-category"
                    value={categoryVal}
                    onChange={(e) => setCategoryVal(e.target.value)}
                    className="bg-transparent text-white lg:text-edblue pl-[50px] pr-[35px] lg:px-[10px] focus:outline-none cursor-pointer appearance-none h-full font-kanit text-[17px] font-normal"
                  >
                    <option
                      value="none"
                      className="bg-edblue text-white"
                      data-placeholder="true"
                    >
                      Categories
                    </option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.slug} className="bg-edblue text-white">
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {/* Chevron Down Icon on the right */}
                  <span className="absolute right-[19px] pointer-events-none flex items-center text-white lg:text-edblue">
                    <svg
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <input
                  type="text"
                  name="search"
                  id="ed-2-header-search"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search courses…"
                  className="w-full bg-transparent px-[20px] text-white lg:text-black focus:outline-0 focus-visible:outline-none placeholder-white/50 lg:placeholder-black/30"
                />
                <button
                  type="submit"
                  className="text-white lg:text-black pr-[20px] hover:text-edyellow transition-colors"
                >
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
              </form>
            )}

            {/* Nav */}
            {!isMobile && (
              <ul className="to-go-to-sidebar-in-mobile ed-header-nav flex lg:flex-col gap-x-[43px] xxl:gap-x-[33px] font-kanit text-[17px] font-normal">
                {NavItems.map((item) => (
                  <NavLink key={item.label} item={item} isMobile={false} />
                ))}
              </ul>
            )}

            {/* Right actions */}
            <div className="flex items-center gap-x-[60px] xxl:gap-x-[25px] lg:gap-x-[20px]">
              <button
                className="ed-cart-opener-btn group relative"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open cart"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g>
                    <path
                      d="M12.9894 13.6354H6.93871C6.06616 13.6354 5.2925 13.0682 5.05637 12.2557L3.01122 5.38995C2.93856 5.14134 2.69705 4.97072 2.42122 4.97072H0.818742C0.446713 4.97072 0.145996 4.67212 0.145996 4.30421C0.145996 3.93629 0.446713 3.6377 0.818742 3.6377H2.42122C3.29377 3.6377 4.06676 4.2049 4.30289 5.01737L4.68568 6.30374H14.9753C15.3951 6.30374 15.7934 6.50169 16.0403 6.83361C16.2852 7.16287 16.3558 7.57477 16.234 7.96402L14.8462 12.3283C14.5744 13.1161 13.8296 13.6354 12.9894 13.6354Z"
                      className="fill-white group-hover:fill-edyellow transition-colors"
                    />
                    <path
                      d="M7.54617 16.9687C6.80414 16.9687 6.20068 16.3707 6.20068 15.6353C6.20068 14.9 6.80414 14.302 7.54617 14.302C8.28821 14.302 8.89167 14.9 8.89167 15.6353C8.89167 16.3707 8.28821 16.9687 7.54617 16.9687Z"
                      className="fill-white group-hover:fill-edyellow transition-colors"
                    />
                    <path
                      d="M12.2556 16.9687C11.5136 16.9687 10.9102 16.3707 10.9102 15.6353C10.9102 14.9 11.5136 14.302 12.2556 14.302C12.9977 14.302 13.6011 14.9 13.6011 15.6353C13.6011 16.3707 12.9977 16.9687 12.2556 16.9687Z"
                      className="fill-white group-hover:fill-edyellow transition-colors"
                    />
                  </g>
                </svg>
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-edyellow text-edblue text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {items.length}
                  </span>
                )}
              </button>

              {!isMobile && (
                isLoggedIn ? (
                  <UserAccountDropdown />
                ) : (
                  <Link
                    href="/login"
                    className="ed-btn to-go-to-sidebar-in-mobile lg:m-[20px] mr-[20px]"
                  >
                    Login
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          {isMobile && (
            <button
              type="button"
              onClick={openSidebar}
              className="ed-mobile-menu-open-btn hidden lg:inline-block text-white text-[18px] hover:text-edyellow transition-colors"
              aria-label="Open sidebar"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          )}
        </div>
      </header>

      <CartDrawer items={items} isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
    </>
  );
}
