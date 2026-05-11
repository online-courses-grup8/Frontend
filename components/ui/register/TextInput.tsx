import React from "react";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  error?: boolean;
  paddingRight?: boolean;
}

export function TextInput({
  icon,
  error,
  paddingRight,
  className,
  ...props
}: TextInputProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
          {icon}
        </span>
      )}
      <input
        {...props}
        className={[
          "w-full rounded-lg border bg-neutral-50 py-2.5 text-sm text-neutral-900 placeholder-neutral-300 outline-none transition-all",
          icon ? "pl-9" : "pl-3",
          paddingRight ? "pr-10" : "pr-3",
          error
            ? "border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-200"
            : "border-neutral-200 focus:border-neutral-400 focus:ring-1 focus:ring-neutral-200 focus:bg-white",
          className ?? "",
        ].join(" ")}
      />
    </div>
  );
}
