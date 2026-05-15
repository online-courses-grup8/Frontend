import { CardPreviewProps } from "@/types/checkout/CheckoutInterfaces";

export function CardPreview({ name, number, expiry, brand }: CardPreviewProps) {
  return (
    <div className="relative mb-[18px] rounded-2xl bg-gradient-to-br from-[#1e1b4b] via-[#3730a3] to-[#6366f1] p-[20px_20px_16px] shadow-[0_10px_30px_rgba(99,102,241,0.30)]">
      {/* Chip Icon */}
      <div className="mb-[14px] text-[22px] text-white/60">&#9635;</div>

      {/* Card Number */}
      <div className="mb-[14px] font-mono text-[16px] font-semibold tracking-[2px] text-white">
        {number ||
          "\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022"}
      </div>

      {/* Bottom Section */}
      <div className="relative flex items-end justify-between">
        <div>
          <p className="m-0 mb-[2px] text-[8px] uppercase tracking-[1.5px] text-white/50">
            CARDHOLDER
          </p>
          <p className="m-0 text-[12px] font-semibold text-white">
            {name || "YOUR NAME"}
          </p>
        </div>

        <div className="text-right">
          <p className="m-0 mb-[2px] text-[8px] uppercase tracking-[1.5px] text-white/50">
            EXPIRES
          </p>
          <p className="m-0 text-[12px] font-semibold text-white">
            {expiry || "MM/YY"}
          </p>
        </div>

        {brand && (
          <div className="absolute right-0 top-0 rounded-[5px] bg-white/20 px-2 py-[3px] text-[9px] font-extrabold tracking-[0.5px] text-white backdrop-blur-sm">
            {brand}
          </div>
        )}
      </div>
    </div>
  );
}
