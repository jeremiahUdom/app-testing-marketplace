
"use server";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { resendConfirmationSchema } from "../schemas/resend-confirmation";

export type ResendConfirmationState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    email?: string;
  };
};

const successMessage =
  "If an account needs email confirmation, a new confirmation link will be sent shortly.";

export const resendConfirmation = async (
  _prevState: ResendConfirmationState,
  formData: FormData
): Promise<ResendConfirmationState> => {
  const parsed = resendConfirmationSchema.safeParse({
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

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: parsed.data.email.trim().toLowerCase(),
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/confirm`,
      },
    });

    if (error) {
      console.error("Resend confirmation failed", {
        code: error.code,
        status: error.status,
      });
    }
  } catch (error) {
    console.error("Unexpected resend confirmation error", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
  }

  return {
    status: "success",
    message: successMessage,
  };
};
