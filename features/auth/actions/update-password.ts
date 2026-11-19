
"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { updatePasswordSchema } from "../schemas/update-password-schema";
import { redirect } from "next/navigation";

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

  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // Confirm that the user has a valid authenticated session.
    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      return {
        status: "error",
        message: "Your password reset session is invalid or has expired. Please request a new reset link.",
      };
    }

    const { error } = await supabase.auth.updateUser({
      password: parsed.data.password,
    });

    if (error) {
      return {
        status: "error",
        message: "We couldn't update your password. Please try again.",
      };
    }
    
    redirect("/login?password_updated=true");
  } catch {
    return {
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
};
