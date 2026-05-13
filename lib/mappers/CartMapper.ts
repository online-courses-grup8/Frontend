import { CartItem } from "@/types/payment/CartItem";
import { CourseSideBarProps } from "@/types/CourseDetails/CourseDetailSideBar";

/**
 * Maps Course Sidebar data to a CartItem format.
 */
export const mapCourseSidebarToCartItem = (data: CourseSideBarProps): CartItem => ({
  id: data.id,
  title: data.title,
  price: data.price,
  image: data.image,
  url: data.url,
  quantity: 1,
});
