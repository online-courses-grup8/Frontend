"use client";

import React from "react";
import { useEditProfile } from "@/hooks/useEditProfile";
import { UserProfile } from "@/types/profile/UserProfile";

interface EditProfileFormProps {
  onSuccess: (patch: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    profileImage?: string;
  }) => void;
  profile: UserProfile;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-medium text-edgray uppercase tracking-wide">
        {label}
      </label>
      {children}
      {error && <span className="text-[11px] text-red-500 mt-0.5">{error}</span>}
    </div>
  );
}

export default function EditProfileForm({ onSuccess, profile }: EditProfileFormProps) {
  const {
    fields,
    setField,
    avatarPreview,
    avatarBase64,
    avatarChanged,
    errors,
    errorMessage,
    isSuccess,
    isDirty,
    isPending,
    fileInputRef,
    formAction,
    handleFileChange,
    openFilePicker,
  } = useEditProfile(profile, onSuccess);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-sm font-bold text-edblue uppercase tracking-wider mb-5">
        Update Profile
      </h3>

      <form action={formAction} className="space-y-4">
        {/* Controlled values sent as FormData to the Server Action */}
        <input type="hidden" name="firstName" value={fields.firstName} />
        <input type="hidden" name="lastName" value={fields.lastName} />
        <input type="hidden" name="phone" value={fields.phoneNumber} />
        <input type="hidden" name="avatar" value={avatarBase64} />

        {errorMessage && !isSuccess && (
          <div className="rounded-xl px-4 py-2.5 text-sm border bg-red-50 border-red-200 text-red-600">
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Field id="firstName" label="First name" error={errors?.firstName}>
            <input
              id="firstName"
              type="text"
              value={fields.firstName}
              onChange={(e) => setField("firstName")(e.target.value)}
              placeholder="First name"
              className="bg-[#f7f4ff] rounded-xl px-4 py-3 text-sm text-edblue outline-none focus:ring-2 ring-edpurple/30 transition"
            />
          </Field>

          <Field id="lastName" label="Last name" error={errors?.lastName}>
            <input
              id="lastName"
              type="text"
              value={fields.lastName}
              onChange={(e) => setField("lastName")(e.target.value)}
              placeholder="Last name"
              className="bg-[#f7f4ff] rounded-xl px-4 py-3 text-sm text-edblue outline-none focus:ring-2 ring-edpurple/30 transition"
            />
          </Field>
        </div>

        <Field id="phone" label="Phone" error={errors?.phone}>
          <input
            id="phone"
            type="tel"
            value={fields.phoneNumber}
            onChange={(e) => setField("phoneNumber")(e.target.value)}
            placeholder="+90 555 555 5555"
            className="bg-[#f7f4ff] rounded-xl px-4 py-3 text-sm text-edblue outline-none focus:ring-2 ring-edpurple/30 transition"
          />
        </Field>

        <Field id="avatarUpload" label="Profile Photo">
          <button
            type="button"
            onClick={openFilePicker}
            className="flex items-center gap-3 w-full border-2 border-dashed border-edpurple/30 bg-[#f7f4ff] rounded-xl px-4 py-3 text-sm text-edgray hover:border-edpurple/60 hover:bg-[#ede9ff] transition"
          >
            {avatarPreview ? (
              <img src={avatarPreview} alt="preview" className="w-8 h-8 rounded-lg object-cover" />
            ) : (
              <i className="fa-solid fa-cloud-arrow-up text-edpurple" />
            )}
            <span>
              {avatarChanged
                ? "Photo selected — change"
                : avatarPreview
                ? "Change photo"
                : "Choose a photo"}
            </span>
          </button>
          <input ref={fileInputRef} type="file" accept="image/jpeg, image/jpg" className="hidden" onChange={handleFileChange} />
        </Field>

        <button
          type="submit"
          disabled={isPending || !isDirty}
          className="w-full ed-btn h-12 rounded-2xl text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-spinner fa-spin" />
              Saving…
            </span>
          ) : (
            "Save Changes"
          )}
        </button>
      </form>
    </div>
  );
}
