"use client";

import { deleteAccountAction, ProfileActionState } from "@/app/actions/profile";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";

const EMPTY: ProfileActionState = {};

export function useDeleteAccount() {
  const [confirmed, setConfirmed] = useState(false);
  const [password, setPassword] = useState("");

  const [state, formAction, isPending] = useActionState<
    ProfileActionState,
    FormData
  >(deleteAccountAction, EMPTY);

  useEffect(() => {
    if (state.success) {
      toast.success(state.message || "Account successfully deleted");
      // Give the user a moment to see the toast before redirecting/reloading
      setTimeout(() => {
        import("next-auth/react").then((m) => {
          m.signOut({ callbackUrl: "/" });
        });
      }, 2000);
    } else if (state.message) {
      toast.error(state.message);
    }
  }, [state.success, state.message, state.timestamp]);

  return {
    confirmed,
    setConfirmed,
    password,
    setPassword,
    errors: state.errors,
    errorMessage: state.message,
    isPending,
    formAction,
  };
}
