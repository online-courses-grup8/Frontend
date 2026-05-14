import type { CSSProperties } from "react";
import type { FormFieldProps } from "../../../types/checkout/CheckoutInterfaces";

export function FormField({
  label,
  placeholder,
  value,
  onChange,
  error,
  maxLength,
  type = "text",
}: FormFieldProps) {
  return (
    <div className="flex flex-1 flex-col gap-1">
      <label className="text-[11px] font-semibold tracking-wider text-[#8888a8]">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        disabled
        className={`
          w-full box-border rounded-[10px] border-[0.5px] p-[10px_12px] text-[13px] 
          text-[#1a1a2e] outline-none transition-colors duration-200 opacity-60
          ${
            error
              ? "border-[#ef4444] bg-[#ef4444]/5"
              : "border-[#e0e0ef] bg-[#f6f6fb]"
          }
        `}
      />

      {error && <span className="text-[10px] text-[#ef4444]">{error}</span>}
    </div>
  );
}
