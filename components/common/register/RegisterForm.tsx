"use client";

import { useActionState, useState, useRef, useEffect } from "react";
import { registerAction } from "@/app/actions/auth";
import { getStrength, strengthMeta } from "@/lib/validations/register";
import { Field } from "@/components/ui/register/Field";
import { TextInput } from "@/components/ui/register/TextInput";
import { EyeToggle } from "@/components/ui/register/EyeToggle";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";
const initialState = { errors: {}, message: undefined, firstName: undefined };

export default function RegisterForm() {
  // ── Server Action state ────────────────────────────────────────────────────
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState,
  );

  // ── Local UI-only state (not sent via server action, handled separately) ──
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarBase64, setAvatarBase64] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  // Mirror password value just for the strength meter (read-only, no onChange needed for submission)
  const [pwValue, setPwValue] = useState("");
  const [confirmValue, setConfirmValue] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  console.log(fileRef)
  const formatPhoneNumber = (val: string) => {
    const digits = val.replace(/\D/g, "");
    const limited = digits.slice(0, 11);
    if (limited.length <= 4) return limited;
    if (limited.length <= 7)
      return `${limited.slice(0, 4)} ${limited.slice(4)}`;
    return `${limited.slice(0, 4)} ${limited.slice(4, 7)} ${limited.slice(7)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneValue(formatPhoneNumber(e.target.value));
  };

  const strength = getStrength(pwValue);
  const meta = strengthMeta[strength];

  // ── Toast on global error ──────────────────────────────────────────────────
  useEffect(() => {
    if (state.message) toast.error(state.message);
  }, [state.message]);

  // ── Detect success: state has firstName but no errors and no message ───────
  const succeeded =
    state !== initialState &&
    !!state.firstName &&
    !state.message &&
    (!state.errors || Object.keys(state.errors).length === 0);

  function handleAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Only allow JPEG/JPG format
    if (file.type !== "image/jpeg" && file.type !== "image/jpg") {
      toast.error("Only JPG/JPEG files are allowed.");
      return;
    }

    setAvatar(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatarBase64(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  const router = useRouter();
  // ── Success screen ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (succeeded) {
      // 1. Trigger the toast
      toast.success("Account created!", {
        description: `Welcome, ${state.firstName}.  You've been signed in. `,
      });

      // 2. Redirect to main/dashboard
      // If they aren't logged in, you might want to send them to /login instead
      window.location.href = "/";
    }
  }, [succeeded, state.firstName, state.isLoggedIn, router]);
  // ── Form ───────────────────────────────────────────────────────────────────
  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {/* Global error banner */}
      {state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600"
        >
          {state.message}
        </p>
      )}

      {/* Avatar picker — submits as Base64 string via hidden input */}
      <div className="flex flex-col items-center gap-2">
        <input type="hidden" name="avatar" value={avatarBase64} />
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
          accept="image/jpeg, image/jpg"
          onChange={handleAvatar}
          className="hidden"
        />
      </div>

      {/* Name row */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" error={state.errors?.firstName}>
          <TextInput
            id="firstName"
            name="firstName"
            placeholder="Ada"
            icon={<i className="fa-solid fa-user text-xs"></i>}
            autoComplete="given-name"
            error={!!state.errors?.firstName}
          />
        </Field>
        <Field label="Last name" error={state.errors?.lastName}>
          <TextInput
            id="lastName"
            name="lastName"
            placeholder="Lovelace"
            icon={<i className="fa-solid fa-user text-xs"></i>}
            autoComplete="family-name"
            error={!!state.errors?.lastName}
          />
        </Field>
      </div>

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

      {/* Phone Number */}
      <Field label="Phone number" error={state.errors?.phoneNumber}>
        <TextInput
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          placeholder="0555 555 5555"
          icon={<i className="fa-solid fa-phone text-xs"></i>}
          value={phoneValue}
          onChange={handlePhoneChange}
          error={!!state.errors?.phoneNumber}
        />
      </Field>

      {/* Password */}
      <Field label="Password" error={state.errors?.password}>
        <div className="relative">
          <TextInput
            id="password"
            name="password"
            type={showPw ? "text" : "password"}
            placeholder="Create a password"
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="new-password"
            error={!!state.errors?.password}
            paddingRight
            onChange={(e) => setPwValue(e.target.value)}
          />
          <EyeToggle show={showPw} onToggle={() => setShowPw((v) => !v)} />
        </div>
        {pwValue.length > 0 && (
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
      <Field label="Confirm password" error={state.errors?.confirm}>
        <div className="relative">
          <TextInput
            id="confirm"
            name="confirm"
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat your password"
            icon={<i className="fa-solid fa-lock text-xs"></i>}
            autoComplete="new-password"
            error={!!state.errors?.confirm}
            paddingRight
            onChange={(e) => setConfirmValue(e.target.value)}
          />
          <EyeToggle
            show={showConfirm}
            onToggle={() => setShowConfirm((v) => !v)}
          />
        </div>
        {confirmValue.length > 0 &&
          !state.errors?.confirm &&
          pwValue === confirmValue && (
            <p className="mt-1 text-[11px] font-medium text-emerald-600">
              <i className="fa-solid fa-circle-check mr-1"></i>
              Passwords match
            </p>
          )}
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className="mt-1 w-full rounded-lg bg-edblue py-3 text-sm font-medium text-white transition-all hover:bg-edpurple active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        {isPending ? (
          <i className="fa-solid fa-spinner fa-spin mr-2"></i>
        ) : null}
        {isPending ? "Creating account…" : "Create account"}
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
