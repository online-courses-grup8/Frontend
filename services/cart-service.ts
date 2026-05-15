import { mapApiToCartItem } from "@/lib/mappers/CartMapper";
import { CartItem } from "@/types/payment/CartItem";
import { extractErrorMessage } from "@/lib/error-utils";
import { toast } from "sonner";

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
              const apiRequest = localItems.map((item) => item.courseId);

              await fetch(`${API_BASE_URL}/api/v1/cart/sync/`, {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ course_ids: apiRequest }),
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
        const data = await response.json();
        // Defensive check for nested data structure
        const items = data.payload?.items || data.items || [];
        return Array.isArray(items) ? items.map(mapApiToCartItem) : [];
      } catch (error) {
        console.error("[CartService.getCartItems] API Error:", error);
        return [];
      }
    }

    // --- 2. Unauthenticated Path (Client-side only) ---
    if (typeof window !== "undefined") {
      try {
        const storedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!storedItems) return [];
        const parsed = JSON.parse(storedItems);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        console.error("[CartService.getCartItems] LocalStorage Error:", e);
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
        const response = await fetch(`${API_BASE_URL}/api/v1/cart/add/`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ course_id: item.courseId }),
        });

        // 1. Parse the JSON response regardless of status
        const result = await response.json();

        if (!response.ok) {
          // 2. Extract the specific error message using utility
          const errorMessage =
            extractErrorMessage(result) || "Failed to add item to cart";

          // 3. Show the specific backend message (e.g., "Course is already in your cart.")
          toast.error(errorMessage);
          return;
        }

        toast.success(`${item.title} added to cart`);
      } catch (error) {
        console.error("[CartService.addToCart] Network/Runtime Error:", error);
        toast.error("A connection error occurred.");
      }
    } else if (typeof window !== "undefined") {
      const items = await this.getCartItems();
      const isAlreadyInCart = items.some(
        (existing) => Number(existing.courseId) === Number(item.courseId),
      );

      if (isAlreadyInCart) {
        toast.warning("This course is already in your cart.");
        return;
      }

      const updatedItems = [...items, { ...item, quantity: 1 }];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedItems));
      toast.success(`${item.title} added to cart`);
    }
  },

  /**
   * Removes an item from the cart by its ID.
   * @param itemId - The ID of the item to remove.
   * @param accessToken - Optional session token for authenticated API calls.
   */
  async removeFromCart(
    cartItemId: number | string,
    accessToken?: string,
  ): Promise<void> {
    if (accessToken) {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/v1/cart/remove/${cartItemId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            `[${response.status}] Failed to remove item from cart`,
          );
        }
        toast.success("Item removed from cart");
      } catch (error) {
        console.error("[CartService.removeFromCart] API Error:", error);
        toast.error("Failed to remove item from cart");
      }
    } else if (typeof window !== "undefined") {
      const items = await this.getCartItems();
      const updatedItems = items.filter(
        (item) => Number(item.id) !== Number(cartItemId),
      );
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedItems));
      toast.success("Item removed from cart");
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
