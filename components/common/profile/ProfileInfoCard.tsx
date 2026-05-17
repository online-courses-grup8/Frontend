"use client";

import { getAssetPath } from "@/lib/assets";
import { formatPhoneNumber } from "@/lib/mappers/ProfileMapper";
import { UserProfile } from "@/types/profile/UserProfile";

interface StatTileProps {
  label: string;
  value: string;
}

function StatTile({ label, value }: StatTileProps) {
  return (
    <div className="bg-[#f7f4ff] rounded-2xl p-4 flex flex-col gap-1">
      <span className="text-[11px] font-medium text-edgray uppercase tracking-wide">
        {label}
      </span>
      <span className="text-base font-bold text-edblue">{value}</span>
    </div>
  );
}

/** Format ISO date string → "May 2026" */
function formatMonth(iso: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

interface ProfileInfoCardProps {
  profile: UserProfile;
}

export default function ProfileInfoCard({ profile }: ProfileInfoCardProps) {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    profileImage,
    createdAt,
    enrollmentCount,
    paymentCount,
  } = profile;

  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  const fullName = `${firstName} ${lastName}`.trim();
  console.log(profileImage, "PROFILE IMAGE NAME");

  const avatarSrc = profileImage
    ? (profileImage.startsWith("data:") || profileImage.startsWith("http")
      ? profileImage
      : getAssetPath("profile", profileImage))
    : null;
  console.log(avatarSrc, "PROFILE PATH");
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      {/* Avatar + name row */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-edpurple to-edblue flex items-center justify-center text-white text-xl font-bold overflow-hidden shadow-md">
            {avatarSrc ? (
              <img src={avatarSrc} alt={fullName} />
            ) : (
              initials || "?"
            )}
          </div>
          {/* Online badge */}
          <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white" />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-edblue truncate">{fullName}</h2>
          <p className="text-sm text-edgray truncate">{email}</p>
          {phoneNumber && (
            <p className="text-xs text-edgray mt-0.5 truncate">
              {formatPhoneNumber(phoneNumber)}
            </p>
          )}
        </div>
      </div>

      {/* Stat grid — real data from the backend */}
      <div className="grid grid-cols-2 gap-3">
        <StatTile label="Member since" value={formatMonth(createdAt)} />
        <StatTile label="Enrolled courses" value={String(enrollmentCount)} />
        <StatTile label="Total payments" value={String(paymentCount)} />
        <StatTile label="Phone" value={formatPhoneNumber(phoneNumber)} />
      </div>
    </div>
  );
}
