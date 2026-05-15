"use client";
import SocialShare from "@/components/ui/SocialShare";
import {
  sidebarConfig,
  SOCIAL_LINKS,
} from "@/constants/courseDetails/CourseRightSideBar";
import { useCart } from "@/hooks/useCart";
import { mapCourseSidebarToCartItem } from "@/lib/mappers/CartMapper";
import { getAssetPath } from "@/lib/assets";
import { CourseSideBarProps } from "@/types/CourseDetails/CourseDetailSideBar";
import Image from "next/image";
import { useRouter } from "next/navigation";

// 1. Ensure you destructure the prop: { sidebarData }
const RightSideBar = ({ sidebarData }: { sidebarData: CourseSideBarProps }) => {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleJoinCourse = async () => {
    await addToCart(mapCourseSidebarToCartItem(sidebarData));
    router.push("/checkout");
  };
  return (
    <div className="right h-full sticky top-[120px] max-w-full w-[370px] lg:w-[300px] shrink-0 space-y-[30px]">
      <div className="border border-[#e5e5e5] rounded-[10px] px-[30px] lg:px-[20px] xxs:px-[15px] py-[35px] lg:py-[25px] xxs:py-[25px]">
        <h5 className="font-semibold text-[24px] text-edblue mb-[20px]">
          Course includes:
        </h5>

        <ul className="mb-[30px]">
          {sidebarConfig.map((item, i) => {
            // 2. Cast item.key as a key of CourseSideBarProps to fix the Index Signature error
            const rawValue = sidebarData[item.key as keyof CourseSideBarProps];

            let displayValue: string | number = "";

            if (typeof rawValue === "boolean") {
              displayValue = rawValue ? "Yes" : "No";
            } else if (rawValue === undefined || rawValue === null) {
              displayValue = "N/A";
            } else {
              displayValue = rawValue;
            }

            return (
              <li
                key={i}
                className="py-[15px] flex flex-wrap gap-[10px] items-center justify-between border-t border-[#e5e5e5] last:border-b"
              >
                <span className="flex items-center gap-[8px] font-semibold text-edblue">
                  <span className="icon">
                    <Image
                      src={getAssetPath("icon", item.icon)}
                      alt={item.label}
                      width={20}
                      height={20}
                      className="h-auto w-5"
                    />
                  </span>
                  <span>{item.label}</span>
                </span>

                <span className="text-[15px] text-edgray">{displayValue}</span>
              </li>
            );
          })}
        </ul>

        <div className="space-y-[12px]">
          <button
            onClick={() => addToCart(mapCourseSidebarToCartItem(sidebarData))}
            className="ed-btn !h-[56px] !rounded-[8px] w-full !bg-transparent border border-edpurple !text-edpurple hover:!bg-edpurple hover:!text-white"
          >
            Add to cart
          </button>
          <button
            onClick={handleJoinCourse}
            className="ed-btn gap-[10px] !h-[56px] !rounded-[8px] w-full"
          >
            Join this Course{" "}
            <span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </span>
          </button>
        </div>

        <SocialShare
          label="Share:"
          data={SOCIAL_LINKS}
          hoverColour="text-edpurple"
          className="gap-[28px] justify-center mt-[22px]"
        />
      </div>
    </div>
  );
};

export default RightSideBar;
