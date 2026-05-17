"use server";

import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import {
  updateProfile as updateProfileService,
  changePassword as changePasswordService,
  deleteAccount as deleteAccountService,
} from "@/services/profile-service";
import {
  validateUpdateProfile,
  validateChangePassword,
} from "@/lib/validations/profile";
import {
  mapToUpdateProfilePayload,
  isUpdateProfileEmpty,
} from "@/lib/mappers/UpdateProfileMapper";
import { extractFieldErrors } from "@/lib/error-utils";


async function getAccessToken(): Promise<string> {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return (session.user as any).accessToken as string;
}


export interface ProfileActionState {
  errors?: Record<string, string>;
  message?: string;
  success?: boolean;
  timestamp?: number;
  profileImage?: string | null;
}


export async function updateProfileAction(
  _prev: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const firstName = (formData.get("firstName") as string) ?? "";
  const lastName = (formData.get("lastName") as string) ?? "";
  const phone = (formData.get("phone") as string) ?? "";
  const avatar = (formData.get("avatar") as string) ?? ""; // Base64 data-URL

  // 1. At least one field must be provided
  if (isUpdateProfileEmpty({ firstName, lastName, phone, avatar })) {
    return { message: "Please update at least one field." };
  }

  // 2. Client-style validation on the server
  const errors = validateUpdateProfile({ firstName, lastName, phone });
  if (Object.keys(errors).length > 0) return { errors };

  // 3. Map form values to the backend payload
  const payload = mapToUpdateProfilePayload({ firstName, lastName, phone, avatar });
  console.log("backend update profile request:", payload);
  try {
    const accessToken = await getAccessToken();
    const result = await updateProfileService(payload, accessToken);

    if (!result.success) {
      console.warn("[updateProfileAction] Update failed. Result data:", result);
      const fieldErrors = extractFieldErrors(result.data);
      if (fieldErrors) {
        return {
          errors: fieldErrors,
          message: "Please fix the errors below.",
          timestamp: Date.now(),
        };
      }
      return {
        message: result.message || "Failed to update profile.",
        timestamp: Date.now(),
      };
    }

    const updatedProfile = result.data?.payload ?? result.data;
    const profileImage = updatedProfile?.profile_image ?? null;

    return {
      success: true,
      message: result.message || "Profile updated successfully!",
      timestamp: Date.now(),
      profileImage,
    };
  } catch (err: any) {
    console.error("[updateProfileAction] Exception in profile update action:", err);
    return {
      message: err instanceof Error ? err.message : "An unexpected error occurred.",
      timestamp: Date.now(),
    };
  }
}

export async function changePasswordAction(
  _prev: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const oldPassword = (formData.get("oldPassword") as string) ?? "";
  const newPassword = (formData.get("newPassword") as string) ?? "";
  const newPassword2 = (formData.get("newPassword2") as string) ?? "";

  // 1. Validate
  const errors = validateChangePassword({
    oldPassword,
    newPassword,
    newPassword2,
  });
  if (Object.keys(errors).length > 0) return { errors };

  try {
    const accessToken = await getAccessToken();
    const result = await changePasswordService(
      {
        current_password: oldPassword,
        new_password: newPassword,
        confirm_new_password: newPassword2,
      },
      accessToken,
    );

    if (!result.success) {
      const fieldErrors = extractFieldErrors(result.data);
      if (fieldErrors) {
        return {
          errors: fieldErrors,
          message: "Please fix the errors below.",
          timestamp: Date.now(),
        };
      }
      return {
        message: result.message || "Failed to change password.",
        timestamp: Date.now(),
      };
    }

    return {
      success: true,
      message: result.message || "Password changed successfully!",
      timestamp: Date.now(),
    };
  } catch (err: any) {
    console.error("[changePasswordAction]", err);
    return {
      message: "An unexpected error occurred.",
      timestamp: Date.now(),
    };
  }
}


export async function deleteAccountAction(
  _prev: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const password = (formData.get("password") as string) ?? "";
  if (!password) return { errors: { password: "Password is required." } };

  try {
    const accessToken = await getAccessToken();
    const result = await deleteAccountService(password, accessToken);

    if (!result.success) {
      const fieldErrors = extractFieldErrors(result.data);
      if (fieldErrors) {
        return {
          errors: fieldErrors,
          message: "Please fix the errors below.",
          timestamp: Date.now(),
        };
      }
      return {
        message: result.message || "Failed to delete account.",
        timestamp: Date.now(),
      };
    }

    return {
      success: true,
      message: result.message || "Account successfully deleted",
      timestamp: Date.now(),
    };
  } catch (err: any) {
    console.error("[deleteAccountAction]", err);
    return { message: "An unexpected error occurred." };
  }
}
