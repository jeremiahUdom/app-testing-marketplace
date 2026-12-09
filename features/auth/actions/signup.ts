"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signupSchema } from "../schemas/signup-schema";

export type SignupState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    email?: string;
    password?: string;
  };
};

export const signup = async (
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> => {
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const errors: SignupState["errors"] = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];

      if (field === "email" || field === "password") {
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

  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    console.error("Signup error:", {
      code: error.code,
      status: error.status,
    });

    return {
      status: "error",
      message: "We couldn't create your account. Please try again.",
    };
  }

  redirect("/dashboard");
};