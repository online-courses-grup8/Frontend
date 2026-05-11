import React from "react";

export function EyeToggle({
  show,
  onToggle,
}: {
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors focus:outline-none cursor-pointer"
      aria-label={show ? "Hide password" : "Show password"}
    >
      <i className={`fa-solid ${show ? "fa-eye-slash" : "fa-eye"} text-sm`}></i>
    </button>
  );
}
