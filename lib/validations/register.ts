export type Strength = 0 | 1 | 2 | 3 | 4;

export function getStrength(pw: string): Strength {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score as Strength;
}

export const strengthMeta: Record<Strength, { label: string; color: string }> = {
  0: { label: "", color: "" },
  1: { label: "Weak", color: "#E24B4A" },
  2: { label: "Fair", color: "#EF9F27" },
  3: { label: "Good", color: "#1D9E75" },
  4: { label: "Strong", color: "#1D9E75" },
};

export interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirm: string;
}

export function validateRegisterForm(values: RegisterFormValues): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!values.firstName.trim()) errs.firstName = "First name is required";
  if (!values.lastName.trim()) errs.lastName = "Last name is required";
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errs.email = "Enter a valid email address";
  
  if (!values.phoneNumber.trim()) {
    errs.phoneNumber = "Phone number is required";
  } else if (!/^0\d{3} \d{3} \d{4}$/.test(values.phoneNumber)) {
    errs.phoneNumber = "Enter a valid phone number (0555 555 5555)";
  }

  if (values.password.length < 8)
    errs.password = "Password must be at least 8 characters";
  else if (!/[A-Z]/.test(values.password))
    errs.password = "Password must contain at least one uppercase letter.";
  if (values.password !== values.confirm) errs.confirm = "Passwords do not match";
  return errs;
}
