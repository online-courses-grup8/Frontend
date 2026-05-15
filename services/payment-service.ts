import { toast } from "sonner";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const PaymentService = {
  /**
   * MOCK Payment Process
   * Simulates a backend call that only requires the last 4 digits and JWT.
   */
  async processPayment(
    accessToken: string,
    last4: string,
  ): Promise<{ success: boolean; orderNumber?: string }> {
    await fetch(`${API_BASE_URL}/api/v1/checkout/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ card_last_four: last4 }),
    });

    toast.success("Mock payment successful!");
    return {
      success: true,
      orderNumber: `TXN-${Math.floor(Math.random() * 1000000)}`,
    };
  },
};
