"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { CartItem } from "@/types/payment/CartItem";
import { CartService } from "@/services/cart-service";
import { useSession } from "next-auth/react";

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  totalPrice: number;
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (itemId: number | string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { data: session } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    try {
      setIsLoading(true);
      const cartItems = await CartService.getCartItems(
        session?.user?.accessToken,
      );
      // Check if the payload exists and contains the items array
      if (cartItems) {
        setItems(cartItems); // Set state to the ARRAY, not the object
      } else {
        setItems([]); // Fallback
      }
    } catch (error) {
      console.error("[CartProvider] Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  }, [session?.user?.accessToken]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (item: CartItem) => {
    await CartService.addToCart(item, session?.user?.accessToken);
    await refreshCart();
  };

  const removeFromCart = async (itemId: number | string) => {
    await CartService.removeFromCart(itemId, session?.user?.accessToken);
    await refreshCart();
  };

  const clearCart = async () => {
    await CartService.clearCart(session?.user?.accessToken);
    await refreshCart();
  };

  const totalPrice = (items || []).reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isLoading,
        totalPrice,
        addToCart,
        removeFromCart,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
};
