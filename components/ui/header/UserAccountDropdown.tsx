"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { logoutAction } from "@/app/actions/auth";

const UserAccountDropdown = () => {
  const { data: session } = useSession();

  const firstName = session?.user?.firstName || "";
  const lastName = session?.user?.lastName || "";
  const fullName = `${firstName} ${lastName}`.trim() || "User";

  return (
    <div className="relative group">
      <button className="ed-btn flex items-center gap-2">
        My Account <i className="fa-solid fa-chevron-down text-[12px]"></i>
      </button>
      <div className="absolute right-0 top-full mt-2 w-[260px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-100 flex flex-col gap-1">
        <div className="flex flex-col items-center pb-4 mb-2">
          <span className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">
            Signed in as
          </span>
          <span className="text-[16px] font-bold text-edblue">
            {fullName}
          </span>
        </div>
        
        <div className="px-3 flex flex-col gap-1">
          <Link href="/my-courses" className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group/item">
            <span className="text-[15px] font-medium text-edblue">My Courses</span>
            <div className="w-[34px] h-[34px] rounded-lg bg-blue-50 flex items-center justify-center">
              <i className="fa-solid fa-book-open text-edblue text-[14px]"></i>
            </div>
          </Link>

          <Link href="/my-tickets" className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group/item">
            <span className="text-[15px] font-medium text-edblue">My Tickets</span>
            <div className="w-[34px] h-[34px] rounded-lg bg-green-50 flex items-center justify-center">
              <i className="fa-solid fa-ticket text-edblue text-[14px]"></i>
            </div>
          </Link>

          <Link href="/profile" className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group/item">
            <span className="text-[15px] font-medium text-edblue">Personal Information</span>
            <div className="w-[34px] h-[34px] rounded-lg bg-fuchsia-50 flex items-center justify-center">
              <i className="fa-solid fa-user text-edblue text-[14px]"></i>
            </div>
          </Link>
        </div>

        <div className="px-3 mt-3 pt-3 border-t border-gray-100/60">
          <form action={logoutAction} className="w-full">
            <button type="submit" className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-red-50/50 transition-colors group/item">
              <span className="text-[15px] font-semibold text-red-500">Logout</span>
              <div className="w-[34px] h-[34px] rounded-lg bg-red-50 flex items-center justify-center">
                <i className="fa-solid fa-arrow-right-from-bracket text-red-500 text-[14px]"></i>
              </div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserAccountDropdown;
