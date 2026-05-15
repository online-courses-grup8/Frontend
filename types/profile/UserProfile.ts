/**
 * Typed representation of the GET /api/v1/profile/ response payload,
 * mapped from the raw backend shape.
 */
export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  profileImage: string | null;
  /** ISO-8601 date string, e.g. "2026-05-12T20:11:58.671554Z" */
  createdAt: string;
  enrollmentCount: number;
  paymentCount: number;
}
