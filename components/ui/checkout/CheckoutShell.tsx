import { CheckoutShellProps } from "@/types/checkout/CheckoutInterfaces";
import { StepIndicator } from "./StepIndicator";

export function CheckoutShell({
  step,
  title,
  onClose,
  children,
  isPage,
}: CheckoutShellProps) {
  const containerClasses = isPage
    ? "w-full max-w-[600px] mx-auto my-8 overflow-y-auto rounded-[24px] bg-white shadow-[0_16px_64px_rgba(80,60,180,0.18)]"
    : "fixed inset-0 z-[1000] flex items-center justify-center bg-[#0f0a28]/45 p-4 backdrop-blur-md";

  const contentClasses = isPage
    ? ""
    : "w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-white shadow-[0_16px_64px_rgba(80,60,180,0.18)]";

  return (
    <div
      className={isPage ? "" : containerClasses}
      onClick={(e) => !isPage && e.target === e.currentTarget && onClose()}
    >
      <div className={isPage ? containerClasses : contentClasses}>
        <div className="flex items-center justify-between px-6 pt-[22px]">
          <div className="flex items-center gap-3">
            <StepIndicator current={step} total={2} />
            <h2 className="m-0 text-[18px] font-bold text-[#1a1a2e]">
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border-none bg-[#f0f0f7] text-[14px] text-[#888] cursor-pointer"
          >
            &times;
          </button>
        </div>
        <div className="p-6 pt-[18px] pb-6">{children}</div>
      </div>
    </div>
  );
}
