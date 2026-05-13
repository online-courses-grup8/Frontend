export interface CartItem {
  id: number; // Unique ID (Cart Item ID for API, Course ID for local)
  courseId: number; // Always the Course ID
  title: string;
  price: number;
  image: string;
  url: string;
  quantity?: number;
}
