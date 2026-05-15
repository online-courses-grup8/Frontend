// ─── Update Profile ───────────────────────────────────────────────────────────

export interface UpdateProfileValues {
  firstName: string;
  lastName: string;
  phone: string;
}

export function validateUpdateProfile(
  values: UpdateProfileValues,
): Record<string, string> {
  const errs: Record<string, string> = {};

  if (values.firstName.trim() && values.firstName.trim().length < 2)
    errs.firstName = "First name must be at least 2 characters.";

  if (values.lastName.trim() && values.lastName.trim().length < 2)
    errs.lastName = "Last name must be at least 2 characters.";

  if (
    values.phone.trim() &&
    !/^\+?[\d\s\-().]{7,20}$/.test(values.phone.trim())
  )
    errs.phone = "Enter a valid phone number.";

  return errs;
}

// ─── Change Password ──────────────────────────────────────────────────────────

export interface ChangePasswordValues {
  oldPassword: string;
  newPassword: string;
  newPassword2: string;
}

export function validateChangePassword(
  values: ChangePasswordValues,
): Record<string, string> {
  const errs: Record<string, string> = {};

  if (!values.oldPassword)
    errs.oldPassword = "Enter your current password.";

  if (!values.newPassword || values.newPassword.length < 8)
    errs.newPassword = "New password must be at least 8 characters.";
  else if (!/[A-Z]/.test(values.newPassword))
    errs.newPassword = "Password must contain at least one uppercase letter.";

  if (values.newPassword !== values.newPassword2)
    errs.newPassword2 = "Passwords do not match.";

  if (values.newPassword === values.oldPassword && values.newPassword)
    errs.newPassword = "New password must be different from your current password.";

  return errs;
}
