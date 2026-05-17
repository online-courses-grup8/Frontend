"use client";

import { useState } from "react";
import { UserProfile } from "@/types/profile/UserProfile";

export function useProfileDisplay(initialProfile: UserProfile) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  const patchProfile = (patch: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    profileImage?: string | null;
  }) => {
    setProfile((prev) => ({
      ...prev,
      ...(patch.firstName !== undefined && { firstName: patch.firstName }),
      ...(patch.lastName !== undefined && { lastName: patch.lastName }),
      ...(patch.phoneNumber !== undefined && { phoneNumber: patch.phoneNumber }),
      ...(patch.profileImage !== undefined && { profileImage: patch.profileImage }),
    }));
  };

  return { profile, patchProfile };
}
