import type { CSSProperties } from "react";
import { SHIPPING, TAX_RATE } from "@/constants/checkout/CheckoutConstants";
import type { OrderReviewProps } from "@/types/checkout/CheckoutInterfaces";
import { calcTotals } from "@/lib/helperCheckout/utils";
export function OrderReview({ items, onNext }: OrderReviewProps) {
  const { subtotal, tax, total } = calcTotals(items);
  const summaryRows: [string, number][] = [
    ["Subtotal", subtotal],
    ["Shipping", SHIPPING],
    [`Tax (${TAX_RATE * 100}%)`, tax],
  ];

  return (
    <>
      <div className="flex flex-col">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center gap-[14px] py-3 ${
              index > 0 ? "border-t-[0.5px] border-[#ebebf5]" : "border-none"
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f4fb] text-[26px]">
              {item.emoji}
            </div>
            <div className="flex-1">
              <p className="m-0 mb-[3px] text-[13px] font-semibold text-[#1a1a2e]">
                {item.name}
              </p>
              <p className="m-0 text-[11px] text-[#9090b0]">
                {item.category ?? "Digital Access"}
              </p>
            </div>
            <p className="text-[14px] font-bold text-[#1a1a2e]">
              ${item.price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="my-[10px] h-[0.5px] bg-[#ebebf5]" />

      <div className="flex flex-col gap-[6px]">
        {summaryRows.map(([label, value]) => (
          <div key={label} className="flex justify-between text-[13px]">
            <span className="text-[#8888a8]">{label}</span>
            <span className="text-[#444466]">${value.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="my-[10px] h-[0.5px] bg-[#ebebf5]" />

      <div className="mb-[18px] mt-2 flex items-baseline justify-between">
        <span className="text-[15px] font-bold text-[#1a1a2e]">Total</span>
        <span className="text-[22px] font-extrabold text-[#6c63d6]">
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={onNext}
        type="button"
        className="w-full cursor-pointer rounded-[14px] border-none bg-gradient-to-br from-[#6c63d6] to-[#8b5cf6] py-[14px] text-[15px] font-bold tracking-[0.2px] text-white shadow-[0_6px_20px_rgba(108,99,214,0.30)] transition-transform active:scale-[0.98]"
      >
        Continue to Payment &rarr;
      </button>
    </>
  );
}
