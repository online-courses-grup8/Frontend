"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { logoutAction } from "@/app/actions/auth";
import { getAssetPath } from "@/lib/assets";

export default function UserDropdown() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const avatarImg = getAssetPath("icon", "avatar.svg");

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!session?.user) return null;

  const userName = session.user.firstName
    ? `${session.user.firstName} ${session.user.lastName}`.trim()
    : (session.user.email?.split("@")[0] || "User");

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-x-3 ed-btn !px-4 hover:shadow-lg transition-all duration-300"
      >
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border border-white/30">
          {session.user.image ? (
            <Image
              src={session.user.image}
              alt={userName}
              width={32}
              height={32}
              className="object-cover"
            />
          ) : (
            <Image src={avatarImg} alt="avatar" width={18} height={18} className="brightness-0 invert" />
          )}
        </div>
        <span className="hidden xl:block text-sm font-medium tracking-wide">
          {userName}
        </span>
        <i className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[100] transition-all duration-300 transform origin-top-right ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }`}
      >
        <div className="p-4 border-b border-gray-50 bg-gray-50/50 text-center">
          <p className="text-xs font-semibold text-edgray uppercase tracking-wider mb-1">Signed in as</p>
          <p className="text-sm font-bold text-edblue truncate">{userName}</p>
        </div>

        <div className="p-2">
          <Link
            href="/my-courses"
            className="flex flex-row-reverse items-center justify-between gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-edpurple/10 transition-colors">
              <i className="fa-solid fa-book-open text-sm" />
            </div>
            <span className="font-medium text-[15px] text-right">My Courses</span>
          </Link>

          <Link
            href="/my-tickets"
            className="flex flex-row-reverse items-center justify-between gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center group-hover:bg-edpurple/10 transition-colors">
              <i className="fa-solid fa-ticket text-sm" />
            </div>
            <span className="font-medium text-[15px] text-right">My Tickets</span>
          </Link>

          <Link
            href="/profile"
            className="flex flex-row-reverse items-center justify-between gap-3 px-4 py-3 text-edblue hover:bg-edpurple/5 hover:text-edpurple rounded-xl transition-colors group"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center group-hover:bg-edpurple/10 transition-colors">
              <i className="fa-solid fa-user text-sm" />
            </div>
            <span className="font-medium text-[15px] text-right">Personal Information</span>
          </Link>
        </div>

        <div className="p-2 bg-gray-50">
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex flex-row-reverse items-center justify-between gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <i className="fa-solid fa-right-from-bracket text-sm" />
              </div>
              <span className="font-semibold text-[15px] text-right">Logout</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
