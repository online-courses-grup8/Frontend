"use client";

import { useDeleteAccount } from "@/hooks/useDeleteAccount";

export default function DeleteAccountCard() {
  const {
    confirmed,
    setConfirmed,
    password,
    setPassword,
    errors,
    isPending,
    formAction,
  } = useDeleteAccount();

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-red-100">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-triangle-exclamation text-red-500 text-sm" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider">
            Delete Account
          </h3>
          <p className="text-[13px] text-edgray mt-1 leading-relaxed">
            Deleting your account will <strong>permanently</strong> remove your
            courses, tickets, and all associated data. This action cannot be
            undone.
          </p>
        </div>
      </div>

      {!confirmed ? (
        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className="w-full border-2 border-red-200 text-red-500 py-3 rounded-2xl text-sm font-semibold hover:bg-red-50 transition"
        >
          I want to delete my account
        </button>
      ) : (
        <form action={formAction} className="space-y-4">
          <div className="space-y-3">
            <p className="text-[13px] font-medium text-red-600">
              Please enter your password to confirm permanent deletion:
            </p>

            <div className="space-y-1">
              <input
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Confirm with your password"
                className="w-full bg-red-50/50 border border-red-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-red-200 transition"
              />
              {errors?.password && (
                <p className="text-[11px] text-red-500 ml-1">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="flex-1 bg-gray-100 text-edgray py-3 rounded-2xl text-sm font-semibold hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending || !password}
                className="flex-1 bg-red-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-red-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="fa-solid fa-spinner fa-spin" />
                    Deleting…
                  </span>
                ) : (
                  "Confirm Delete"
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
