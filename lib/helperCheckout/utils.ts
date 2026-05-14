import { SHIPPING, TAX_RATE } from "@/constants/checkout/CheckoutConstants";
import {
  CardBrand,
  CheckoutCartItem,
  Totals,
} from "@/types/checkout/CheckoutInterfaces";

export function calcTotals(items: CheckoutCartItem[]): Totals {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + SHIPPING + tax;

  return { subtotal, tax, total };
}

export function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
}

export function detectCardBrand(number: string): CardBrand {
  const normalized = number.replace(/\s/g, "");

  if (normalized.startsWith("4")) return "VISA";
  if (normalized.startsWith("5")) return "MC";
  if (normalized.startsWith("3")) return "AMEX";

  return null;
}

export function createOrderNumber(): string {
  return `TXN-${Math.floor(Math.random() * 90000 + 10000)}`;
}

export function validateCard(card: {
  name: string;
  number: string;
  expiry: string;
  cvv: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!card.name.trim()) {
    errors.name = "Cardholder name is required";
  }

  if (card.number.replace(/\s/g, "").length < 16) {
    errors.number = "Enter a valid 16-digit card number";
  }

  if (card.expiry.length < 5) {
    errors.expiry = "Enter a valid expiry MM/YY";
  }

  if (card.cvv.length < 3) {
    errors.cvv = "Enter a valid CVV";
  }

  return errors;
}
