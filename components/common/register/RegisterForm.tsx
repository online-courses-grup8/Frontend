"use client";

import { useRegisterForm } from "@/hooks/useRegisterForm";
import { Field } from "@/components/ui/register/Field";
import { TextInput } from "@/components/ui/register/TextInput";
import { EyeToggle } from "@/components/ui/register/EyeToggle";
import Link from "next/link";

export default function RegisterForm() {
  const {
    fileRef,
    avatar,
    handleAvatar,
    firstName, setFirstName,
    lastName, setLastName,
    email, setEmail,
    password, setPassword,
    confirm, setConfirm,
    showPw, setShowPw,
    showConfirm, setShowConfirm,
    errors,
    submitted, setSubmitted,
    isSubmitting,
    strength,
    meta,
    handleSubmit
  } = useRegisterForm();

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500 text-4xl">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="text-2xl font-semibold text-neutral-900">
          Account created!
        </h2>
        <p className="text-sm text-neutral-500">
          Welcome, {firstName}. You&apos;re all set.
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
      {/* Avatar */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="group relative h-24 w-24 rounded-full border-2 border-dashed border-neutral-300 bg-neutral-50 overflow-hidden transition-colors hover:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 cursor-pointer"
          aria-label="Upload profile photo"
        >
          {avatar ? (
            <img
              src={avatar}
              alt="Profile preview"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <span className="flex flex-col items-center justify-center h-full text-neutral-400 group-hover:text-neutral-600 transition-colors">
              <i className="fa-solid fa-camera text-2xl"></i>
            </span>
          )}
        </button>
        <span className="text-xs text-neutral-400">Upload profile photo</span>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleAvatar}
          className="hidden"
        />
      </div>

      {/* Name row */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" error={errors.firstName}>
          <TextInput
            id="firstName"
            placeholder="Ada"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            icon={<i className="fa-solid fa-user text-xs"></i>}
            autoComplete="given-name"
            error={!!errors.firstName}
          />
        </Field>
        <Field label="Last name" error={errors.lastName}>
          <TextInput
            id="lastName"
            placeholder="Lovelace"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            icon={<i className="fa-solid fa-user text-xs"></i>}
            autoComplete="family-name"
            error={!!errors.lastName}
          />
        </Field>
      </div>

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="new-password"
            error={!!errors.password}
            paddingRight
          />
          <EyeToggle show={showPw} onToggle={() => setShowPw((v) => !v)} />
        </div>
        {password.length > 0 && (
          <div className="mt-2 space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-[3px] flex-1 rounded-full transition-all duration-300"
                  style={{ background: i <= strength ? meta.color : "#e5e5e5" }}
                />
              ))}
            </div>
            <p
              className="text-[11px] font-medium"
              style={{ color: meta.color || "#aaa" }}
            >
              {meta.label} password
            </p>
          </div>
        )}
      </Field>

      {/* Confirm password */}
      <Field label="Confirm password" error={errors.confirm}>
        <div className="relative">
          <TextInput
            id="confirm"
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat your password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="new-password"
            error={!!errors.confirm}
            paddingRight
          />
          <EyeToggle
            show={showConfirm}
            onToggle={() => setShowConfirm((v) => !v)}
          />
        </div>
        {confirm.length > 0 && !errors.confirm && password === confirm && (
          <p className="mt-1 text-[11px] font-medium text-emerald-600">
            <i className="fa-solid fa-circle-check mr-1"></i>
            Passwords match
          </p>
        )}
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 w-full rounded-lg bg-edblue py-3 text-sm font-medium text-white transition-all hover:bg-edpurple active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        {isSubmitting ? (
          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
        ) : null}
        {isSubmitting ? "Creating account..." : "Create account"}
      </button>

      <p className="text-center text-xs text-neutral-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-edblue underline underline-offset-2 hover:text-edpurple transition-colors"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}

