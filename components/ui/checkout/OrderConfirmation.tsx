import type { CSSProperties } from "react";
import {
  SHIPPING,
  TAX_RATE,
} from "../../../constants/checkout/CheckoutConstants";
import type { OrderConfirmationProps } from "../../../types/checkout/CheckoutInterfaces";
import { calcTotals } from "@/lib/helperCheckout/utils";

export function OrderConfirmation({
  items,
  total,
  orderNumber,
  onClose,
}: OrderConfirmationProps) {
  const { tax } = calcTotals(items);

  return (
    <div className="w-full max-w-[480px] mx-auto p-4 text-center">
      {/* Progress Steps (Done) */}
      <div className="mb-5 flex items-center justify-center">
        {[1, 2].map((number, index) => (
          <div key={number} className="flex items-center">
            <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-gradient-to-br from-[#6c63d6] to-[#8b5cf6] text-[13px] font-bold text-white">
              &#10003;
            </div>
            {index < 1 && (
              <div className="mx-1 h-0.5 w-6 rounded-sm bg-gradient-to-r from-[#6c63d6] to-[#8b5cf6]" />
            )}
          </div>
        ))}
      </div>

      {/* Success Icon */}
      <div className="mb-4 flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#34d399] text-[28px] font-bold text-white shadow-[0_10px_28px_rgba(16,185,129,0.28)]">
          &#10003;
        </div>
      </div>

      <h2 className="m-0 mb-2 text-[20px] font-bold text-[#1a1a2e]">
        Payment Successful!
      </h2>
      <p className="m-0 mb-[14px] text-[13px] leading-relaxed text-[#8888a8]">
        Your order has been placed. A confirmation email will arrive shortly.
      </p>

      {/* Order ID Badge */}
      <div className="mb-[18px] inline-block rounded-full border-[0.5px] border-[#6c63d6]/25 bg-[#6c63d6]/10 px-4 py-1.5 text-[12px] font-semibold text-[#6c63d6]">
        Order #{orderNumber}
      </div>

      {/* Compact Receipt Card */}
      <div className="mb-[18px] flex flex-col gap-1.5 rounded-[14px] border-[0.5px] border-[#e8e8f5] bg-[#f8f8fd] p-4 text-left">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-[12px]">
            <span className="text-[#8888a8]">
              {item.emoji} {item.name.split(" ").slice(0, 3).join(" ")} &times;
            </span>
            <span className="font-medium text-[#444466]">
              ${item.price.toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex justify-between text-[12px]">
          <span className="text-[#8888a8]">Shipping</span>
          <span className="font-medium text-[#444466]">
            ${SHIPPING.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-[12px]">
          <span className="text-[#8888a8]">Tax ({TAX_RATE * 100}%)</span>
          <span className="font-medium text-[#444466]">${tax.toFixed(2)}</span>
        </div>

        <div className="mt-1 flex justify-between border-t-[0.5px] border-[#e8e8f5] pt-2.5 text-[14px] font-bold text-[#1a1a2e]">
          <span>Total charged</span>
          <span className="text-[#6c63d6]">${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onClose}
        type="button"
        className="w-full cursor-pointer rounded-[14px] border-none bg-gradient-to-br from-[#6c63d6] to-[#8b5cf6] py-[14px] text-[15px] font-bold tracking-[0.2px] text-white shadow-[0_6px_20px_rgba(108,99,214,0.28)] transition-transform active:scale-[0.98]"
      >
        View Courses
      </button>
    </div>
  );
}
