"use client";
import React, { useState } from "react";
import { StarRating } from "./StarRating";
import { submitContactForm } from "@/services/contact-service";
import { toast } from "sonner";

interface FeedbackFormProps {
  title?: string;
  showStars?: boolean;
  textareaLabel?: string;
  textareaPlaceholder?: string;
  buttonText?: string;
  className?: string;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({
  title,
  showStars = true,
  textareaLabel = "Your Message*",
  textareaPlaceholder = "Your Message",
  buttonText = "Post Review",
  className = "mt-[50px]",
}) => {
  const [userRating, setUserRating] = useState<number>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    const promise = submitContactForm({
      name,
      email,
      message,
      ...(showStars && { rating: userRating }),
    })
      .then(() => {
        setName("");
        setEmail("");
        setMessage("");
        setUserRating(0);
      })
      .catch((err: any) => {
        if (err?.isValidationError && err.errors) {
          setFieldErrors(err.errors);
        }
        throw err;
      })
      .finally(() => {
        setIsSubmitting(false);
      });

    toast.promise(promise, {
      loading: "Sending your message...",
      success: "Your message has been sent successfully!",
      error: (err: any) => err.message || "Failed to send your message. Please try again later.",
    });
  };

  return (
    <div className={className}>
      {title && (
        <h5 className="font-semibold text-[22px] text-edblue mb-[17px]">
          {title}
        </h5>
      )}

      {showStars && (
        <StarRating
          rating={userRating}
          setRating={setUserRating}
          isInteractive={true}
        />
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 xxs:grid-cols-1 gap-[30px] xs:gap-[20px] text-[16px]"
        noValidate
      >
        <div>
          <label
            htmlFor="user-name"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            Your Name*
          </label>
          <input
            type="text"
            id="user-name"
            placeholder="Your Name"
            className={`border h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none ${fieldErrors.name ? "border-red-500" : "border-[#ECECEC]"
              }`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          {fieldErrors.name && (
            <p className="text-red-500 text-[14px] mt-[8px]">
              {fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="user-email"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            Your Email*
          </label>
          <input
            type="email"
            id="user-email"
            placeholder="Your Email"
            className={`border h-[55px] px-[20px] xs:px-[15px] rounded-[4px] w-full focus:outline-none ${fieldErrors.email ? "border-red-500" : "border-[#ECECEC]"
              }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {fieldErrors.email && (
            <p className="text-red-500 text-[14px] mt-[8px]">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div className="col-span-2 xxs:col-span-1">
          <label
            htmlFor="user-message"
            className="font-lato font-semibold text-edblue block mb-[12px]"
          >
            {textareaLabel}
          </label>
          <textarea
            id="user-message"
            placeholder={textareaPlaceholder}
            className={`border h-[145px] p-[20px] rounded-[4px] w-full focus:outline-none ${fieldErrors.message ? "border-red-500" : "border-[#ECECEC]"
              }`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
          {fieldErrors.message && (
            <p className="text-red-500 text-[14px] mt-[8px]">
              {fieldErrors.message[0]}
            </p>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-edpurple h-[55px] px-[24px] rounded-[10px] text-[16px] font-medium text-white hover:bg-edblue transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : buttonText}
            {!isSubmitting && (
              <span className="icon pl-[10px]">
                <i className="fa-solid fa-arrow-right-long"></i>
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;
