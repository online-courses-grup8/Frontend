"use client";

import { useRef, useState, useActionState, useEffect } from "react";
import { toast } from "sonner";
import { UserProfile } from "@/types/profile/UserProfile";
import { updateProfileAction, ProfileActionState } from "@/app/actions/profile";
import { formatPhoneNumber } from "@/lib/profile-utils";
import { getAssetPath } from "@/lib/assets";

const EMPTY: ProfileActionState = {};

export function useEditProfile(
  initialProfile: UserProfile,
  onSuccess: (patch: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    profileImage?: string;
  }) => void,
) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState(
    initialProfile.profileImage ? getAssetPath("img", initialProfile.profileImage) : ""
  );
  const [avatarBase64, setAvatarBase64] = useState("");
  const [avatarChanged, setAvatarChanged] = useState(false);

  const [fields, setFields] = useState({
    firstName: initialProfile.firstName ?? "",
    lastName: initialProfile.lastName ?? "",
    phoneNumber: formatPhoneNumber(initialProfile.phoneNumber ?? ""),
  });

  const [state, formAction, isPending] = useActionState<ProfileActionState, FormData>(
    updateProfileAction,
    EMPTY,
  );

  useEffect(() => {
    if (state.success) {
      toast.success("Profile updated ✓");
      onSuccess({
        ...fields,
        profileImage: state.profileImage ?? undefined,
      });
      setAvatarChanged(false);
    } else if (state.message && !state.errors) {
      toast.error(state.message);
    }
  }, [state.success, state.message, state.timestamp]);

  const setField = (key: keyof typeof fields) => (value: string) => {
    const finalValue = key === "phoneNumber" ? formatPhoneNumber(value) : value;
    setFields((prev) => ({ ...prev, [key]: finalValue }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Only allow JPEG/JPG format
    if (file.type !== "image/jpeg" && file.type !== "image/jpg") {
      toast.error("Only JPG/JPEG files are allowed.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAvatarPreview(result);
      setAvatarBase64(result);
      setAvatarChanged(true);
    };
    reader.readAsDataURL(file);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const isDirty =
    fields.firstName !== (initialProfile.firstName ?? "") ||
    fields.lastName !== (initialProfile.lastName ?? "") ||
    fields.phoneNumber !== formatPhoneNumber(initialProfile.phoneNumber ?? "") ||
    avatarChanged;

  return {
    fields,
    setField,
    avatarPreview,
    avatarBase64,
    avatarChanged,
    errors: state.errors,
    errorMessage: state.message,
    isSuccess: state.success,
    isDirty,
    isPending,
    fileInputRef,
    formAction,
    handleFileChange,
    openFilePicker,
  };
}
