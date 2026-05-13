import { CartItem } from "@/types/payment/CartItem";
import { CourseSideBarProps } from "@/types/CourseDetails/CourseDetailSideBar";
import { getAssetPath } from "../assets";
import { get } from "http";

/**
 * Maps Course Sidebar data to a CartItem format.
 */
export const mapCourseSidebarToCartItem = (
  data: CourseSideBarProps,
): CartItem => ({
  id: data.id, // Use course ID as local ID
  courseId: data.id,
  title: data.title,
  price: data.price,
  url: data.url,
  image: getAssetPath("img", data.image),
  quantity: 1,
});

export const mapApiToCartItem = (data: any): CartItem => {
  // Use the cart item's unique ID for removal operations if it exists,
  // otherwise fallback to course_id.

  return {
    id: data.id,
    courseId: data.course_id,
    title: data.course_title || "Untitled Course",
    price: data.price ? parseFloat(data.price) : 0,
    url: data.slug ?? "",
    image: getAssetPath("img", data.thumbnail),
  };
};
