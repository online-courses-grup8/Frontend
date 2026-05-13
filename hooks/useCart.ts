"use client";

import { useCartContext } from "@/context/CartProvider";

/**
 * Hook to manage cart state and operations.
 * Now uses the global CartContext for cross-component synchronization.
 */
export const useCart = () => {
  return useCartContext();
};
