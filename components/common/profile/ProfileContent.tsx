"use client";

import { useProfileDisplay } from "@/hooks/useProfileDisplay";
import { UserProfile } from "@/types/profile/UserProfile";
import ChangePasswordForm from "./ChangePasswordForm";
import DeleteAccountCard from "./DeleteAccountCard";
import EditProfileForm from "./EditProfileForm";
import ProfileInfoCard from "./ProfileInfoCard";

interface ProfileContentProps {
  initialProfile: UserProfile;
}

export default function ProfileContent({
  initialProfile,
}: ProfileContentProps) {
  const { profile, patchProfile } = useProfileDisplay(initialProfile);
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <ProfileInfoCard profile={profile} />
      <EditProfileForm onSuccess={patchProfile} profile={profile} />
      <ChangePasswordForm />
      <DeleteAccountCard />
    </div>
  );
}
