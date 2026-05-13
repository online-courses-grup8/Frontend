export interface LoginFormValues {
  email: string;
  password: string;
}

export function validateLoginForm(
  values: LoginFormValues,
): Record<string, string> {
  const errs: Record<string, string> = {};

  // Email validation
  if (
    !values.email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
  ) {
    errs.email = "Enter a valid email address";
  }

  // Password validation: Required + Min Length 8
  if (!values.password) {
    errs.password = "Password is required";
  } else if (values.password.length < 8) {
    errs.password = "Password must be at least 8 characters long";
  }

  return errs;
}
