"use client";

import { useState } from "react";
import { OrderConfirmation } from "../../ui/checkout/OrderConfirmation";
import { OrderReview } from "../../ui/checkout/OrderReview";
import { PaymentForm } from "../../ui/checkout/PaymentForm";

import { calcTotals } from "@/lib/helperCheckout/utils";
import {
  CheckoutStep,
  CheckoutCartItem,
} from "@/types/checkout/CheckoutInterfaces";
import { CheckoutShell } from "../../ui/checkout/CheckoutShell";

interface CheckoutContainerProps {
  items: CheckoutCartItem[];
  onClose: () => void;
  isPage?: boolean;
}

export default function CheckoutContainer({
  items,
  onClose,
  isPage = false,
}: CheckoutContainerProps) {
  const [step, setStep] = useState<CheckoutStep>(1);
  const [orderNumber, setOrderNumber] = useState("");
  const { total } = calcTotals(items);

  if (step === 1) {
    return (
      <CheckoutShell
        step={1}
        title="Order Review"
        onClose={onClose}
        isPage={isPage}
      >
        <OrderReview
          items={items}
          onNext={() => setStep(2)}
          onClose={onClose}
        />
      </CheckoutShell>
    );
  }

  if (step === 2) {
    return (
      <CheckoutShell step={2} title="Payment" onClose={onClose} isPage={isPage}>
        <PaymentForm
          total={total}
          onBack={() => setStep(1)}
          onSuccess={(nextOrderNumber) => {
            setOrderNumber(nextOrderNumber);
            setStep(3);
          }}
          onClose={onClose}
        />
      </CheckoutShell>
    );
  }

  return (
    <CheckoutShell
      step={3}
      title="Confirmation"
      onClose={onClose}
      isPage={isPage}
    >
      <OrderConfirmation
        items={items}
        total={total}
        orderNumber={orderNumber}
        onClose={onClose}
      />
    </CheckoutShell>
  );
}
