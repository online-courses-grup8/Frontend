import { useState, FormEvent } from "react";
import { validateLoginForm } from "@/lib/validations/login";
import { submitLoginForm } from "@/services/login-service";
import { toast } from "sonner";

export function useLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): boolean {
    const errs = validateLoginForm({ email, password });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitLoginForm({
        email,
        password,
      });
      setSubmitted(true);
      toast.success("Logged in successfully!");
    } catch (error: any) {
      if (error.isValidationError && error.errors) {
        setErrors(error.errors);
        toast.error(error.message || "Please fix the errors in the form.");
      } else {
        toast.error(error.message || "Invalid credentials or login failed.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    email, setEmail,
    password, setPassword,
    showPw, setShowPw,
    errors,
    submitted, setSubmitted,
    isSubmitting,
    handleSubmit
  };
}
