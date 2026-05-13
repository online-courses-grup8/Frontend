"use client";

import { CartDrawerProps } from "@/types/payment/CartDrawerProps";
import React from "react";
import { CartService } from "@/services/cart-service";
import { useSession } from "next-auth/react";

// Using the interfaces defined above
const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  setIsOpen,
  items,
  onRemoveItem,
}) => {
  const { data: session } = useSession();
  const totalPrice = items.reduce((acc, item) => acc + item.price, 0);

  const handleRemove = async (id: number | string) => {
    // Call the service
    await CartService.removeFromCart(id, session?.user?.accessToken);
    // Call the callback to update UI
    if (onRemoveItem) onRemoveItem(id);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] ${isOpen ? "visible" : "invisible"}`}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Slide-in Panel */}
      <div
        className={`absolute right-0 top-0 w-[420px] max-w-full h-full bg-white flex flex-col transition-transform duration-400 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-[25px] border-b border-edgray/20 pb-[23px] pt-[22px]">
          <h5 className="text-[20px] font-semibold text-edblue">
            My Cart List
          </h5>
          <h6 className="text-edgray">
            ({items.length.toString().padStart(2, "0")} Items)
          </h6>
        </div>

        <div className="overflow-y-auto grow">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-[20px] py-[30px] px-[25px] border-b border-edgray/20"
            >
              <img
                src={item.image}
                alt={item.title}
                className="rounded-[10px] shrink-0 w-[70px]"
              />
              <div className="grow">
                <h6 className="font-medium text-[18px] text-edblue leading-tight">
                  <a href={item.url} className="hover:text-edpurple">
                    {item.title}
                  </a>
                </h6>
                <h6 className="font-medium text-edgray mt-1">
                  ${item.price.toFixed(2)}
                </h6>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-[20px] text-edgray hover:text-edpurple"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="mt-auto px-[25px] mb-[30px]">
          <div className="flex items-center justify-between font-medium text-[18px] text-edblue mb-[33px]">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="space-y-[15px]">
            <button className="ed-btn w-full border border-edblue text-edblue hover:bg-edblue hover:text-white">
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
