"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { loginAction } from "@/app/actions/auth";
import { Field } from "@/components/ui/register/Field";
import { TextInput } from "@/components/ui/register/TextInput";
import { EyeToggle } from "@/components/ui/register/EyeToggle";
import { toast } from "sonner";
import Link from "next/link";

const initialState = { errors: {}, message: undefined };

export default function LoginForm() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);

  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  // When the action returns no errors and no message, login succeeded
  const succeeded =
    state !== initialState &&
    !state.message &&
    (!state.errors || Object.keys(state.errors).length === 0);

  useEffect(() => {
    if (succeeded) {
      toast.success("Logged in successfully!");
      window.location.href = "/";
    }
  }, [succeeded, router]);

  useEffect(() => {
    if (state.message) {
      toast.error(state.message);
    }
  }, [state.message]);

  if (succeeded) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500 text-4xl">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="text-2xl font-semibold text-neutral-900">
          Welcome back!
        </h2>
        <p className="text-sm text-neutral-500">You have successfully logged in.</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {/* Global error message */}
      {state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600"
        >
          {state.message}
        </p>
      )}

      {/* Email */}
      <Field label="Email address" error={state.errors?.email}>
        <TextInput
          id="email"
          name="email"
          type="email"
          placeholder="ada@example.com"
          icon={<i className="fa-solid fa-envelope text-xs"></i>}
          autoComplete="email"
          error={!!state.errors?.email}
        />
      </Field>

      {/* Password */}
      <Field label="Password" error={state.errors?.password}>
        <div className="relative">
          <TextInput
            id="password"
            name="password"
            type={showPw ? "text" : "password"}
            placeholder="Enter your password"
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="current-password"
            error={!!state.errors?.password}
            paddingRight
          />
          <EyeToggle show={showPw} onToggle={() => setShowPw((v) => !v)} />
        </div>
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className="mt-1 w-full rounded-lg bg-edblue py-3 text-sm font-medium text-white transition-all hover:bg-edpurple active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        {isPending ? (
          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
        ) : null}
        {isPending ? "Signing in…" : "Sign in"}
      </button>

      <p className="text-center text-xs text-neutral-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-edblue underline underline-offset-2 hover:text-edpurple transition-colors"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
}
