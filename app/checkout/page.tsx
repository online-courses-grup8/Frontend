"use client";

import CheckoutContainer from "@/components/common/checkout/CheckoutContainer";
import { useCart } from "@/hooks/useCart";
import { CheckoutCartItem } from "@/types/checkout/CheckoutInterfaces";
import { CartItem } from "@/types/payment/CartItem";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const { items, isLoading } = useCart();
  const router = useRouter();
  const [initialItems, setInitialItems] = useState<CartItem[] | null>(null);

  useEffect(() => {
    if (!isLoading && items.length > 0 && !initialItems) {
      setInitialItems(items);
    }
  }, [items, isLoading, initialItems]);

  // 1. Handle Loading State
  if (isLoading && !initialItems) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-edblue"></div>
      </div>
    );
  }

  // 2. Handle Empty State
  const activeItems = initialItems || items;
  if (!isLoading && activeItems.length === 0) {
    return (
      <div className="flex flex-col items-center bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100 justify-center min-h-[60vh] gap-4">
        <h1 className="text-2xl font-bold text-edblue">Your cart is empty</h1>
        <p className="text-edgray">Add some courses to get started!</p>
        <button
          onClick={() => router.push("/courses")}
          className="ed-btn bg-edblue text-white px-6 py-2 rounded-lg"
        >
          Browse Courses
        </button>
      </div>
    );
  }

  const checkoutItems: CheckoutCartItem[] = activeItems.map(
    (item: CartItem) => ({
      id: typeof item.id === "string" ? parseInt(item.id) : item.id,
      name: item.title,
      price: item.price,
      category: "Digital Access",
      emoji: "\uD83C\uDF93",
    }),
  );

  const handleClose = () => {
    router.push("/courses");
  };

  return (
    <div className="bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100 pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-edblue mb-8 text-center">
            Checkout
          </h1>
          <CheckoutContainer
            items={checkoutItems}
            onClose={handleClose}
            isPage={true}
          />
        </div>
      </div>
    </div>
  );
}
