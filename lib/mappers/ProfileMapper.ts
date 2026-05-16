import { UserProfile } from "@/types/profile/UserProfile";

/**
 * Maps a raw GET /api/v1/profile/ payload to the typed `UserProfile` shape.
 *
 * Raw shape:
 * {
 *   id, first_name, last_name, email,
 *   phone_number, profile_image, created_at,
 *   enrollment_count, payment_count
 * }
 */
export function mapToUserProfile(raw: any): UserProfile {
  return {
    id:              raw.id               ?? 0,
    firstName:       raw.first_name       ?? "",
    lastName:        raw.last_name        ?? "",
    email:           raw.email            ?? "",
    phoneNumber:     raw.phone_number     ?? null,
    profileImage:    raw.profile_image    ?? null,
    createdAt:       raw.created_at       ?? "",
    enrollmentCount: raw.enrollment_count ?? 0,
    paymentCount:    raw.payment_count    ?? 0,
  };
}

export { formatPhoneNumber } from "@/lib/profile-utils";
