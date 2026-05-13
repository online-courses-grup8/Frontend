"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { NavItems } from "@/constants/header/TopBarData";
import NavLink from "./NavLink";
import { getAssetPath } from "@/lib/assets";

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-edblue/80 duration-[400ms] transition-opacity ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <div
        ref={sidebarRef}
        className={`ed-sidebar fixed top-0 right-0 z-[101] h-full md:w-50% sm:w-60% xxs:w-full bg-white shadow-xl transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <Link href="/" onClick={onClose}>
            <Image
              src={getAssetPath("img", "/logo.png")}
              alt="Logo"
              width={130}
              height={40}
            />
          </Link>
          <button
            className="text-edblue text-xl hover:text-edpurple transition-colors"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Mobile Nav */}
        <nav className="overflow-y-auto h-[calc(100%-64px)]">
          <ul className="ed-header-nav flex flex-col">
            {NavItems.map((item) => (
              <NavLink
                key={item.label}
                item={item}
                isMobile={true}
                onClose={onClose}
              />
            ))}
          </ul>

          {/* Mobile CTA */}
          <div className="p-5">
            <Link
              href="/contact"
              className="ed-btn w-full justify-center"
              onClick={onClose}
            >
              Apply Now
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
