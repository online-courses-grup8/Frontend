import { CartItem } from "./CartItem";

export interface CartDrawerProps {
  /** Controls whether the drawer is visible or hidden */
  isOpen: boolean;

  /** Function to update the visibility state (e.g., closing the drawer) */
  setIsOpen: (isOpen: boolean) => void;

  /** Array of items to display in the cart */
  items: CartItem[];

  /** Optional callback for when an item is removed */
  onRemoveItem?: (id: number | string) => void;
}
