"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import type {
  CardState,
  PaymentFormProps,
} from "@/types/checkout/CheckoutInterfaces";
import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
  validateCard,
} from "@/lib/helperCheckout/utils";
import { CardPreview } from "./CardPreview";
import { FormField } from "./FormField";
import { MOCK_CARD_DATA } from "@/constants/checkout/mockCardData";
import { PaymentService } from "@/services/payment-service";
import { useCart } from "@/hooks/useCart";

export function PaymentForm({ total, onBack, onSuccess }: PaymentFormProps) {
  const { data: session } = useSession();
  const { refreshCart } = useCart();
  const [card, setCard] = useState<CardState>(MOCK_CARD_DATA);
  const [errors, setErrors] = useState<Partial<CardState>>({});
  const [loading, setLoading] = useState(false);
  const brand = detectCardBrand(card.number);

  function setCardField(key: keyof CardState, value: string): void {
    setCard((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: "" }));
    }
  }

  async function handlePay(): Promise<void> {
    const nextErrors = validateCard(card);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    const last4 = card.number.replace(/\s/g, "").slice(-4);
    const token = (session?.user as any)?.accessToken as string;

    const result = await PaymentService.processPayment(token, last4);

    setLoading(false);
    if (result.success && result.orderNumber) {
      await refreshCart();
      onSuccess(result.orderNumber);
    }
  }

  return (
    <>
      <CardPreview
        name={card.name}
        number={card.number}
        expiry={card.expiry}
        brand={brand}
      />

      {/* Main Form Container */}
      <div className="mb-3.5 flex flex-col gap-3">
        <FormField
          label="Cardholder Name"
          placeholder="John Doe"
          value={card.name}
          error={errors.name}
          onChange={(value) => setCardField("name", value)}
        />

        <FormField
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          value={card.number}
          error={errors.number}
          maxLength={19}
          onChange={(value) => setCardField("number", formatCardNumber(value))}
        />

        {/* Expiry and CVV Row */}
        <div className="flex gap-2.5">
          <FormField
            label="Expiry Date"
            placeholder="MM/YY"
            value={card.expiry}
            error={errors.expiry}
            maxLength={5}
            onChange={(value) => setCardField("expiry", formatExpiry(value))}
          />
          <FormField
            label="CVV"
            placeholder={"\u2022\u2022\u2022"}
            value={card.cvv}
            error={errors.cvv}
            maxLength={4}
            onChange={(value) =>
              setCardField("cvv", value.replace(/\D/g, "").slice(0, 4))
            }
          />
        </div>
      </div>

      <p className="mb-3.5 text-center text-[11px] text-[#9090b0]">
        &#128274; Your payment info is encrypted and secure
      </p>

      {/* Action Buttons */}
      <div className="flex gap-2.5">
        <button
          onClick={onBack}
          type="button"
          className="cursor-pointer whitespace-nowrap rounded-xl border-none bg-[#f0f0f7] px-4 py-3 text-[13px] text-[#7070a0] transition-colors hover:bg-[#e8e8f0]"
        >
          &larr; Back
        </button>

        <button
          onClick={handlePay}
          disabled={loading}
          type="button"
          className="flex-1 cursor-pointer rounded-xl border-none bg-gradient-to-br from-[#6c63d6] to-[#8b5cf6] py-3 text-[14px] font-bold tracking-wide text-white shadow-[0_6px_20px_rgba(108,99,214,0.28)] transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Processing\u2026" : `Pay $${total.toFixed(2)}`}
        </button>
      </div>
    </>
  );
}
