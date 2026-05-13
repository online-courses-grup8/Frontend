import { CartItem } from "@/types/payment/CartItem";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const LOCAL_STORAGE_KEY = "ed_cart_items";

/**
 * Cart Service
 * Provides functions to manage the shopping cart.
 * - Authenticated users: Items are stored and managed via the backend API.
 * - Unauthenticated users: Items are stored in the browser's localStorage.
 */
export const CartService = {
  /**
   * Fetches all items currently in the cart.
   * @param accessToken - Optional session token for authenticated API calls.
   */
  async getCartItems(accessToken?: string): Promise<CartItem[]> {
    // --- 1. Authenticated Path (with Sync Logic) ---
    if (accessToken) {
      // Check if there are local items to "merge" before fetching
      if (typeof window !== "undefined") {
        const storedItems = localStorage.getItem(LOCAL_STORAGE_KEY);

        if (storedItems) {
          try {
            const localItems: CartItem[] = JSON.parse(storedItems);

            if (localItems.length > 0) {
              // Push local items to the server
              await fetch(`${API_BASE_URL}/api/v1/cart/merge`, {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ items: localItems }),
              });

              // Clean up local storage after successful merge
              localStorage.removeItem(LOCAL_STORAGE_KEY);
            }
          } catch (e) {
            console.error("[CartService.getCartItems] Sync Error:", e);
          }
        }
      }

      // Now fetch the final consolidated cart from the API
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/cart/`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`[${response.status}] Failed to fetch cart items`);
        }

        return await response.json();
      } catch (error) {
        console.error("[CartService.getCartItems] API Error:", error);
        return [];
      }
    }

    // --- 2. Unauthenticated Path (Client-side only) ---
    if (typeof window !== "undefined") {
      const storedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
      try {
        return storedItems ? JSON.parse(storedItems) : [];
      } catch (e) {
        console.error("[CartService.getCartItems] LocalStorage Parse Error:", e);
        return [];
      }
    }

    return [];
  },

  /**
   * Adds a course to the cart.
   * @param item - The CartItem to add.
   * @param accessToken - Optional session token for authenticated API calls.
   */
  async addToCart(item: CartItem, accessToken?: string): Promise<void> {
    if (accessToken) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/cart/`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ courseId: item.id }), // Assuming backend needs courseId
        });

        if (!response.ok) {
          throw new Error(`[${response.status}] Failed to add item to cart`);
        }
      } catch (error) {
        console.error("[CartService.addToCart] API Error:", error);
      }
    } else if (typeof window !== "undefined") {
      const items = await this.getCartItems();
      const isAlreadyInCart = items.some((existing) => existing.id === item.id);

      if (!isAlreadyInCart) {
        const updatedItems = [...items, { ...item, quantity: 1 }];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedItems));
      }
    }
  },

  /**
   * Removes an item from the cart by its ID.
   * @param itemId - The ID of the item to remove.
   * @param accessToken - Optional session token for authenticated API calls.
   */
  async removeFromCart(
    itemId: number | string,
    accessToken?: string,
  ): Promise<void> {
    if (accessToken) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/cart/${itemId}/`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`[${response.status}] Failed to remove item from cart`);
        }
      } catch (error) {
        console.error("[CartService.removeFromCart] API Error:", error);
      }
    } else if (typeof window !== "undefined") {
      const items = await this.getCartItems();
      const updatedItems = items.filter((item) => item.id !== itemId);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedItems));
    }
  },

  /**
   * Clears all items from the cart.
   * @param accessToken - Optional session token for authenticated API calls.
   */
  async clearCart(accessToken?: string): Promise<void> {
    if (accessToken) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/cart/clear/`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`[${response.status}] Failed to clear cart`);
        }
      } catch (error) {
        console.error("[CartService.clearCart] API Error:", error);
      }
    } else if (typeof window !== "undefined") {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  },
};
