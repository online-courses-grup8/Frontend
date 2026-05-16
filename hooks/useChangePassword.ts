"use client";

import { useState, useActionState, useEffect } from "react";
import { toast } from "sonner";
import { changePasswordAction, ProfileActionState } from "@/app/actions/profile";

const EMPTY: ProfileActionState = {};

export function useChangePassword() {
  const [fields, setFields] = useState({
    oldPassword: "",
    newPassword: "",
    newPassword2: "",
  });

  const setField = (key: keyof typeof fields) => (v: string) =>
    setFields((f) => ({ ...f, [key]: v }));

  const [state, formAction, isPending] = useActionState<ProfileActionState, FormData>(
    changePasswordAction,
    EMPTY,
  );

  useEffect(() => {
    if (state.success) {
      toast.success("Password updated ✓");
      setFields({ oldPassword: "", newPassword: "", newPassword2: "" });
    } else if (state.message && !state.errors) {
      toast.error(state.message);
    }
  }, [state.success, state.message, state.timestamp]);

  /** Simple score 1–4 based on length. */
  const passwordScore = (() => {
    const len = fields.newPassword.length;
    if (len === 0) return 0;
    if (len < 6)   return 1;
    if (len < 8)   return 2;
    if (len < 12)  return 3;
    return 4;
  })();

  const passwordStrengthLabel = ["", "Too weak", "Weak — use at least 8 characters", "Fair", "Strong"][passwordScore];

  return {
    fields,
    setField,
    errors: state.errors,
    errorMessage: state.message,
    isSuccess: !!state.success,
    isPending,
    formAction,
    passwordScore,
    passwordStrengthLabel,
  };
}
