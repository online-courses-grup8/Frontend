import { extractErrorMessage } from "@/lib/error-utils";
import { mapToUserProfile } from "@/lib/mappers/ProfileMapper";
import { UserProfile } from "@/types/profile/UserProfile";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  profile_image?: string; // Base64 data-URL
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_new_password: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function authHeaders(accessToken: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
}

// ─── API Calls ────────────────────────────────────────────────────────────────

/**
 * GET /api/v1/profile/
 * Fetches the full profile of the currently authenticated user.
 * The backend wraps the data in { status, payload, errorMessage }.
 */
export async function fetchProfile(accessToken: string): Promise<UserProfile> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/profile/`, {
      headers: authHeaders(accessToken),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        extractErrorMessage(data) ?? `Request failed (${response.status})`,
      );
    }

    // Unwrap the envelope: { status, payload, errorMessage }
    const raw = data?.payload ?? data;
    return mapToUserProfile(raw);
  } catch (error) {
    console.error("[fetchProfile]", error);
    throw error;
  }
}

/**
 * PATCH /api/v1/profile/update/
 * Updates the authenticated user's profile fields (first/last name, phone, avatar).
 */
export async function updateProfile(
  payload: UpdateProfilePayload,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/profile/update/`, {
      method: "PATCH",
      headers: authHeaders(accessToken),
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(result) || "Update failed",
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Profile updated successfully!",
      data: result,
    };
  } catch (error) {
    console.error("[updateProfile]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}

/**
 * POST /api/v1/auth/password/change/
 * Changes the authenticated user's password.
 */
export async function changePassword(
  payload: ChangePasswordPayload,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/profile/change-password/`,
      {
        method: "PUT",
        headers: authHeaders(accessToken),
        body: JSON.stringify(payload),
      },
    );
    console.log(response);
    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(result) || "Password change failed",
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Password changed successfully!",
      data: result,
    };
  } catch (error) {
    console.error("[changePassword]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}

/**
 * DELETE /api/v1/profile/delete/
 * Permanently deletes the authenticated user's account.
 * Requires the current password for confirmation.
 */
export async function deleteAccount(
  password: string,
  accessToken: string,
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/profile/delete/`, {
      method: "DELETE",
      headers: authHeaders(accessToken),
      body: JSON.stringify({ password }),
    });

    // 204 No Content — success with no body
    if (response.status === 204) {
      return { success: true, message: "Account deleted successfully." };
    }

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: extractErrorMessage(result) || "Account deletion failed",
        data: result,
      };
    }

    return {
      success: true,
      message: result.message || "Account deleted successfully.",
      data: result,
    };
  } catch (error) {
    console.error("[deleteAccount]", error);
    return {
      success: false,
      message: "A network error occurred.",
    };
  }
}
