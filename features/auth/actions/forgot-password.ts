
"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { forgotPasswordSchema } from "../schemas/forgot-password-schema";

export type ForgotPasswordState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    email?: string;
  };
};

export const forgotPassword = async (
  _prevState: ForgotPasswordState,
  formData: FormData
): Promise<ForgotPasswordState> => {
  // Validate the form data against the schema
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted field.",
      errors: {
        email: parsed.error.issues[0]?.message,
      },
    };
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Send the password reset email
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email);

  if (error) {
    console.error("Password reset request failed:", {
      code: error.code,
      status: error.status,
    });
    
    return {
      status: "error",
      message: "We couldn't process your request. Please try again.",
    };
  }

  return {
    status: "success",
    message:
      "If an account exists with this email address, you'll receive a password reset link shortly.",
  };
};
