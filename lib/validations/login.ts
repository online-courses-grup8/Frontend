export interface LoginFormValues {
  email: string;
  password: string;
}

export function validateLoginForm(values: LoginFormValues): Record<string, string> {
  const errs: Record<string, string> = {};
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errs.email = "Enter a valid email address";
  if (!values.password)
    errs.password = "Password is required";
  return errs;
}
