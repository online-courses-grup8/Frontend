import { UpdateProfilePayload } from "@/services/profile-service";

export interface UpdateProfileFormValues {
  firstName:  string;
  lastName:   string;
  phone:      string;
  avatar:     string; // Base64 data-URL
}

/**
 * Maps camelCase form values to the snake_case payload expected by
 * PATCH /api/v1/profile/update/
 *
 * Only includes fields that were actually filled in — the backend
 * accepts a partial update, so we never send empty strings.
 */
export function mapToUpdateProfilePayload(
  values: UpdateProfileFormValues,
): UpdateProfilePayload {
  const payload: UpdateProfilePayload = {};

  if (values.firstName.trim()) payload.first_name    = values.firstName.trim();
  if (values.lastName.trim())  payload.last_name     = values.lastName.trim();
  if (values.phone.trim())     payload.phone_number  = values.phone.trim();
  if (values.avatar)           payload.profile_image = values.avatar;

  return payload;
}

/** Returns true when the mapper would produce an empty payload (nothing to send). */
export function isUpdateProfileEmpty(values: UpdateProfileFormValues): boolean {
  return (
    !values.firstName.trim() &&
    !values.lastName.trim()  &&
    !values.phone.trim()     &&
    !values.avatar
  );
}
