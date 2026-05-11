import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { validateRegisterForm, getStrength, strengthMeta } from "@/lib/validations/register";
import { submitRegisterForm } from "@/services/register-service";
import { toast } from "sonner";

export function useRegisterForm() {
  const fileRef = useRef<HTMLInputElement>(null);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const strength = getStrength(password);
  const meta = strengthMeta[strength];

  function handleAvatar(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatar(URL.createObjectURL(file));
  }

  function validate(): boolean {
    const errs = validateRegisterForm({ firstName, lastName, email, password, confirm });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitRegisterForm({
        firstName,
        lastName,
        email,
        password,
        confirm,
      });
      setSubmitted(true);
      toast.success("Account created successfully!");
    } catch (error: any) {
      if (error.isValidationError && error.errors) {
        setErrors(error.errors);
        toast.error(error.message || "Please fix the errors in the form.");
      } else {
        toast.error(error.message || "Something went wrong during registration.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    fileRef,
    avatar,
    handleAvatar,
    firstName, setFirstName,
    lastName, setLastName,
    email, setEmail,
    password, setPassword,
    confirm, setConfirm,
    showPw, setShowPw,
    showConfirm, setShowConfirm,
    errors,
    submitted, setSubmitted,
    isSubmitting,
    strength,
    meta,
    handleSubmit
  };
}
