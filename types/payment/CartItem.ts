export interface CartItem {
  id: number | string;
  title: string;
  price: number;
  image: string;
  url: string;
  quantity?: number; // Optional, in case you add quantity logic later
}
