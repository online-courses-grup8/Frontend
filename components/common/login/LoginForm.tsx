"use client";

import { useLoginForm } from "@/hooks/useLoginForm";
import { Field } from "@/components/ui/register/Field";
import { TextInput } from "@/components/ui/register/TextInput";
import { EyeToggle } from "@/components/ui/register/EyeToggle";
import Link from "next/link";

export default function LoginForm() {
  const {
    email, setEmail,
    password, setPassword,
    showPw, setShowPw,
    errors,
    submitted, setSubmitted,
    isSubmitting,
    handleSubmit
  } = useLoginForm();

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500 text-4xl">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="text-2xl font-semibold text-neutral-900">
          Welcome back!
        </h2>
        <p className="text-sm text-neutral-500">
          You have successfully logged in.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm underline text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer"
        >
          Back to form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Email */}
      <Field label="Email address" error={errors.email}>
        <TextInput
          id="email"
          type="email"
          placeholder="ada@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<i className="fa-solid fa-envelope text-xs"></i>}
          autoComplete="email"
          error={!!errors.email}
        />
      </Field>

      {/* Password */}
      <Field label="Password" error={errors.password}>
        <div className="relative">
          <TextInput
            id="password"
            type={showPw ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="current-password"
            error={!!errors.password}
            paddingRight
          />
          <EyeToggle show={showPw} onToggle={() => setShowPw((v) => !v)} />
        </div>
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 w-full rounded-lg bg-edblue py-3 text-sm font-medium text-white transition-all hover:bg-edpurple active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        {isSubmitting ? (
          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
        ) : null}
        {isSubmitting ? "Signing in..." : "Sign in"}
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
