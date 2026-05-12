"use client";

import { getAssetPath } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { logoutAction } from "@/app/actions/auth";

/**
 * TopBar is a Client Component because its parent (Header) is "use client".
 * It reads the session via useSession() which is provided by AuthProvider
 * in the root layout — no extra fetch, no async needed.
 */
const TopBar = () => {
  const phoneImg = getAssetPath("icon", "phone.svg");
  const chatImg = getAssetPath("icon", "chat.svg");
  const avatarImg = getAssetPath("icon", "avatar.svg");
  const mailSvg = getAssetPath("icon", "mail.svg");

  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated" && !!session?.user;

  return (
    <div>
      {" "}
      <div className="bg-edblue flex items-center justify-between lg:justify-center lg:gap-x-[20px]">
        {/* Contacts */}
        <div className="flex items-center gap-x-[32px] xl:gap-x-[15px] gap-y-[6px] py-[18px] pl-[30px] xl:pl-[10px] lg:pl-0 lg:order-2 sm:pt-0 sm:pb-[10px] xl:hidden">
          <a
            href="mailto:info@example.com"
            className="flex items-center gap-x-[10px] font-light text-white/80 hover:text-white transition-colors"
          >
            <span className=" shrink-0 xl:hidden">
              <Image src={mailSvg} alt="mail" width={14} height={10} />
            </span>
            <span>info@example.com</span>
          </a>
          <a
            href="tel:+20866660112"
            className="flex items-center gap-x-[10px] font-light text-white/80 hover:text-white transition-colors"
          >
            <span className=" shrink-0 xl:hidden">
              <Image src={phoneImg} alt="phone" width={16} height={16} />
            </span>
            <span>+208-6666-0112</span>
          </a>
        </div>

        {/* Notice */}
        <p className="font-medium text-white text-[16px] xxs:text-[14px]  lg:w-full xl:pl-[15px] lg:order-1  lg:my-[10px] text-center  sm:text-center">
          Edutics Flash Discount: Starting at{" "}
          <span className="text-edyellow">$3.49/mo</span> for a Limited time
        </p>

        {/* Actions */}
        <div className="shrink-0 flex items-center gap-x-[30px] xl:gap-x-[15px] text-white lg:order-3 sm:hidden">
          <div className="flex gap-x-[30px] xl:gap-x-[15px]">
            <a
              href="#"
              className="flex items-center gap-x-[10px] font-light text-white/80 hover:text-white transition-colors"
            >
              <span className="shrink-0">
                <Image src={chatImg} alt="chat" width={16} height={16} />
              </span>
              Live Chat
            </a>

            {isLoggedIn ? (
              /* Logout — wrapped in a form so it calls the Server Action */
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex items-center gap-x-[10px] font-light text-white/80 hover:text-white transition-colors cursor-pointer pr-[20px]"
                >
                  <span className="shrink-0">
                    <Image src={avatarImg} alt="avatar" width={16} height={16} />
                  </span>
                  Logout
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-x-[10px] font-light text-white/80 hover:text-white transition-colors"
              >
                <span className="shrink-0">
                  <Image src={avatarImg} alt="avatar" width={16} height={16} />
                </span>
                Login
              </Link>
            )}
          </div>

          {!isLoggedIn && (
            <Link
              href="/register"
              className="ed-btn !h-[60px] !rounded-none sm:!px-[15px]"
            >
              Register
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopBar;
