"use client";

import React, { useState } from "react";
import { useChangePassword } from "@/hooks/useChangePassword";

function PasswordField({
  id,
  label,
  name,
  error,
  value,
  onChange,
}: {
  id: string;
  label: string;
  name: string;
  error?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-medium text-edgray uppercase tracking-wide">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#f7f4ff] rounded-xl px-4 py-3 pr-11 text-sm text-edblue outline-none focus:ring-2 ring-edpurple/30 transition"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-edgray hover:text-edpurple transition"
          tabIndex={-1}
          aria-label={show ? "Hide password" : "Show password"}
        >
          <i className={`fa-solid ${show ? "fa-eye-slash" : "fa-eye"} text-sm`} />
        </button>
      </div>
      {error && <span className="text-[11px] text-red-500 mt-0.5">{error}</span>}
    </div>
  );
}

const STRENGTH_COLOR = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-400"];

export default function ChangePasswordForm() {
  const {
    fields,
    setField,
    errors,
    errorMessage,
    isSuccess,
    isPending,
    formAction,
    passwordScore,
    passwordStrengthLabel,
  } = useChangePassword();

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-sm font-bold text-edblue uppercase tracking-wider mb-5">
        Change Password
      </h3>

      <form action={formAction} className="space-y-4">
        {/* Hidden controlled values — Server Action reads FormData */}
        <input type="hidden" name="oldPassword"  value={fields.oldPassword} />
        <input type="hidden" name="newPassword"  value={fields.newPassword} />
        <input type="hidden" name="newPassword2" value={fields.newPassword2} />

        {errorMessage && !isSuccess && (
          <div className="rounded-xl px-4 py-2.5 text-sm border bg-red-50 border-red-200 text-red-600">
            {errorMessage}
          </div>
        )}

        <PasswordField
          id="oldPassword"
          label="Current password"
          name="oldPassword-display"
          error={errors?.oldPassword}
          value={fields.oldPassword}
          onChange={setField("oldPassword")}
        />
        <PasswordField
          id="newPassword"
          label="New password"
          name="newPassword-display"
          error={errors?.newPassword}
          value={fields.newPassword}
          onChange={setField("newPassword")}
        />
        <PasswordField
          id="newPassword2"
          label="Confirm new password"
          name="newPassword2-display"
          error={errors?.newPassword2}
          value={fields.newPassword2}
          onChange={setField("newPassword2")}
        />

        {/* Strength indicator */}
        {passwordScore > 0 && (
          <div className="space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i <= passwordScore ? STRENGTH_COLOR[passwordScore] : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] text-edgray">{passwordStrengthLabel}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full ed-btn h-12 rounded-2xl text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-spinner fa-spin" />
              Saving…
            </span>
          ) : (
            "Update Password"
          )}
        </button>
      </form>
    </div>
  );
}
