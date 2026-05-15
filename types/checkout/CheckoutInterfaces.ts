import type { ReactNode } from "react";

export interface CheckoutCartItem {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
}

export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

export interface CardState {
  name: string;
  number: string;
  expiry: string;
  cvv: string;
}

export type CardBrand = "VISA" | "MC" | "AMEX" | null;
export type CheckoutStep = 1 | 2 | 3;

export interface StepIndicatorProps {
  current: number;
  total?: number;
}

export interface CheckoutShellProps {
  step: number;
  title: string;
  onClose: () => void;
  children: ReactNode;
  isPage?: boolean;
}

export interface FormFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  maxLength?: number;
  type?: string;
}

export interface CardPreviewProps {
  name: string;
  number: string;
  expiry: string;
  brand: CardBrand;
}

export interface OrderReviewProps {
  items: CheckoutCartItem[];
  onNext: () => void;
  onClose: () => void;
}

export interface PaymentFormProps {
  total: number;
  onBack: () => void;
  onSuccess: (orderNumber: string) => void;
  onClose: () => void;
}

export interface OrderConfirmationProps {
  items: CheckoutCartItem[];
  total: number;
  orderNumber: string;
  onClose: () => void;
}


