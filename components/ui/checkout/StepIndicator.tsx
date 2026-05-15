import { StepIndicatorProps } from "@/types/checkout/CheckoutInterfaces";

export function StepIndicator({ current, total = 2 }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-0">
      {Array.from({ length: total }, (_, index) => {
        const number = index + 1;
        const done = number < current;
        const active = number === current;

        return (
          <div key={number} className="flex items-center">
            {/* Step Circle */}
            <div
              className={`
                flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full 
                text-[13px] font-bold transition-colors duration-300
                ${
                  done || active
                    ? "bg-gradient-to-br from-[#6c63d6] to-[#8b5cf6] text-white"
                    : "bg-[#e8e8f3] text-[#a0a0c0]"
                }
              `}
            >
              {done ? "\u2713" : number}
            </div>

            {/* Connecting Line */}
            {index < total - 1 && (
              <div
                className={`
                  mx-1 h-0.5 w-6 rounded-sm transition-colors duration-300
                  ${
                    done
                      ? "bg-gradient-to-r from-[#6c63d6] to-[#8b5cf6]"
                      : "bg-[#e8e8f3]"
                  }
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
