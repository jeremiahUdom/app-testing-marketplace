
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

  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase.auth.resetPasswordForEmail(
      parsed.data.email,
      {
        redirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/confirm?next=/reset-password`,
      }
    );

    if (error) {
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
  } catch {
    return {
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
};
