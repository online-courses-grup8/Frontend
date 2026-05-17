"use client";

import BottomBar from "@/components/ui/header/BottomBar";
import MobileSidebar from "@/components/ui/header/MobileSideBar";
import TopBar from "@/components/ui/header/TopBar";
import HomeHeader from "@/components/ui/header/HomeHeader";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useIsSticky } from "@/hooks/UseScrollPosition";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

export default function Header() {
  const isSticky = useIsSticky(100);
  const isMobile = useIsMobile("(max-width: 1199px)");
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const openSidebar = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSidebarOpen(true);
  }, []);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  if (pathname === "/") {
    return (
      <>
        <MobileSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <HomeHeader
          isMobile={isMobile}
          isSticky={isSticky}
          openSidebar={openSidebar}
        />
      </>
    );
  }

  return (
    <>
      <MobileSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <header className="absolute z-[99] top-0 left-0 right-0 xl:inset-x-0 xxl:inset-x-0 min-[1600px]:inset-x-[100px] bg-white rounded-none min-[1600px]:rounded-bl-[10px] min-[1600px]:rounded-br-[10px]">
        {" "}
        {/* ── Top bar ─────────────────────────────────────────────── */}
        {pathname !== "/register" &&
          pathname !== "/login" &&
          pathname !== "/checkout" &&
          pathname !== "/profile" && <TopBar />}
        {/* ── Bottom bar ──────────────────────────────────────────── */}
        <BottomBar
          isMobile={isMobile}
          searchOpen={searchOpen}
          setSearchOpen={setSearchOpen}
          openSidebar={openSidebar}
          isSticky={isSticky}
        />
      </header>
    </>
  );
}

