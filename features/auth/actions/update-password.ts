
"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { updatePasswordSchema } from "../schemas/update-password-schema";

export type UpdatePasswordState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    password?: string;
    confirmPassword?: string;
  };
};

export const updatePassword = async (
  _prevState: UpdatePasswordState,
  formData: FormData
): Promise<UpdatePasswordState> => {
  const parsed = updatePasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    const errors: UpdatePasswordState["errors"] = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];

      if (field === "password" || field === "confirmPassword") {
        errors[field] ??= issue.message;
      }
    }

    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors,
    };
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    console.log(error)

    console.error("Update password error:", {
      code: error.code,
      status: error.status,
    });

    return {
      status: "error",
      message: "We couldn't update your password. Please try again.",
    };
  }
  
  return {
    status: "success",
    message: "Your password has been updated successfully. You can now sign in with your new password.",
  };
};
