"use client";

import { useState } from "react";
import MobileUserDropdownItem from "./MobileUserDropdownItem";
import { logoutAction } from "@/app/actions/auth";

export default function MobileUserDropdown({ fullName, onClose }: MobileUserDropdownProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <div className="mb-8 px-5 py-5 flex flex-col items-start bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50">
      <div className="flex flex-col items-start w-full mb-2 pb-4 border-b border-gray-100 text-left">
        <span className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">
          Signed in as
        </span>
        <span className="text-[16px] font-bold text-edblue">
          {fullName}
        </span>
      </div>

      <button
        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
        className="flex items-center justify-between w-full py-3 text-edblue text-left font-medium text-[16px]"
      >
        My Account
        <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${isUserMenuOpen ? "rotate-180" : ""}`}></i>
      </button>

      <div className={`flex flex-col w-full gap-2 overflow-hidden transition-all duration-300 ${isUserMenuOpen ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
        <MobileUserDropdownItem
          href="/my-courses"
          onClick={onClose}
          iconClass="fa-solid fa-book-open"
          iconBgClass="bg-blue-50"
          iconColorClass="text-edblue"
          label="My Courses"
        />
        <MobileUserDropdownItem
          href="/my-tickets"
          onClick={onClose}
          iconClass="fa-solid fa-ticket"
          iconBgClass="bg-green-50"
          iconColorClass="text-edblue"
          label="My Tickets"
        />
        <MobileUserDropdownItem
          href="/profile"
          onClick={onClose}
          iconClass="fa-solid fa-user"
          iconBgClass="bg-fuchsia-50"
          iconColorClass="text-edblue"
          label="Personal Information"
        />

        <div className="mt-2 pt-4 border-t border-gray-100">
          <MobileUserDropdownItem
            isAction={true}
            actionFn={logoutAction}
            onClick={onClose}
            iconClass="fa-solid fa-arrow-right-from-bracket"
            iconBgClass="bg-red-50"
            iconColorClass="text-red-500"
            label="Logout"
            labelColorClass="text-red-500"
            hoverClass="hover:bg-red-50/50"
          />
        </div>
      </div>
    </div>
  );
}
