"use client";
import { NavItems } from "@/constants/header/BottomBarData";
import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import NavLink from "./NavLink";
import { useSession } from "next-auth/react";
import { logoutAction } from "@/app/actions/auth";

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;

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
        className={`fixed inset-0 z-[100] bg-edblue/80 duration-[400ms] transition-opacity ${isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <div
        ref={sidebarRef}
        className={`ed-sidebar fixed top-0 right-0 z-[101] h-full md:w-50% sm:w-60% xxs:w-full bg-white shadow-xl transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <Link href="/" onClick={onClose}>
            <Image
              src={getAssetPath("img", "logo.png")}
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
          {!isLoggedIn && (
            <div className="p-5">
              <Link
                href="/contact"
                className="ed-btn w-full justify-center"
                onClick={onClose}
              >
                Apply Now
              </Link>
            </div>
          )}
          {/* Mobile Auth Actions */}
          {!isLoggedIn ? (
            <div className="px-5 pb-5 pt-10 flex flex-col gap-3">
              <Link
                href="/register"
                className="ed-btn w-full  !bg-transparent border border-edblue !text-edblue hover:!bg-edblue hover:!text-white justify-center"
                onClick={onClose}
              >
                Sign Up
              </Link>
              <Link
                href="/login"
                className="ed-btn w-full  justify-center"
                onClick={onClose}
              >
                Sign in
              </Link>
            </div>
          ) : (
            <div className="px-5 pb-5 flex flex-col gap-1">
              <Link
                href="/my-courses"
                className="flex items-center gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
                onClick={onClose}
              >
                <i className="fa-solid fa-book-open text-sm w-5" />
                <span className="font-medium">My Courses</span>
              </Link>
              <Link
                href="/my-tickets"
                className="flex items-center gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
                onClick={onClose}
              >
                <i className="fa-solid fa-ticket text-sm w-5" />
                <span className="font-medium">My Tickets</span>
              </Link>
              <Link
                href="/profile"
                className="flex items-center gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
                onClick={onClose}
              >
                <i className="fa-solid fa-user text-sm w-5" />
                <span className="font-medium">Personal Information</span>
              </Link>
              
              <div className="h-px bg-gray-100 my-2" />

              <form action={logoutAction} onSubmit={onClose}>
                <button
                  type="submit"
                  className="ed-btn w-full justify-center !bg-red-50 !text-red-500 hover:!bg-red-500 hover:!text-white border-none shadow-none"
                >
                  <i className="fa-solid fa-right-from-bracket mr-2" />
                  Logout
                </button>
              </form>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
