"use client";

import { EmailValidation } from "@/lib/validations/newsNotification";
import { submitNewsNotificationForm } from "@/services/news-notification-service";
import { toast } from "sonner";

export const useNewsNotification = () => {
  const handleSubscribe = async (email: string) => {
    // 1. Client-side validation using your schema
    const result = EmailValidation.safeParse({ email });

    if (!result.success) {
      // Grabs the specific message: "Please enter a valid email address"
      const errorMessage = result.error.issues[0]?.message;
      return toast.error(errorMessage);
    }

    // 2. API Call with Sonner promise handling
    toast.promise(submitNewsNotificationForm(email), {
      loading: "Subscribing...",
      success: (data) => data?.payload.message || "Success!",
      error: (err) => {
        // 1. Check if it's your custom validation error object
        if (err.isValidationError && err.errors) {
          /**
           * If err.errors is an array of strings, we join them.
           * If it's an object (like { email: ["Invalid"] }), we extract the values.
           */
          const errorMessages = Array.isArray(err.errors)
            ? err.errors.join(", ")
            : Object.values(err.errors).flat().join(", ");

          return errorMessages || err.message;
        }

        // 2. Fallback for standard Error objects
        return err.message;
      },
    });
  };

  return { handleSubscribe };
};
