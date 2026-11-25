
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { loginSchema } from "../schemas/login-schema";
import { redirectSchema } from "../schemas/redirect-schema";

export type LoginState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: {
    email?: string;
    password?: string;
  };
};

export const login = async (
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> => {
  // Validate the form data against the login schema
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If validation fails, construct an error response with field-specific messages
  if (!parsed.success) {
    const errors: LoginState["errors"] = {};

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

  // If validation succeeds, attempt to log in the user with Supabase
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Attempt to sign in the user with the provided email and password
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    console.error("Login failed:", {
      code: error.code,
      status: error.status,
    });
    
    return {
      status: "error",
      message: "Invalid email or password. Please try again.",
    };
  }

  const parsedRedirect = redirectSchema.safeParse(
    formData.get("next")
  );

  redirect(
    parsedRedirect.success
      ? parsedRedirect.data
      : "/dashboard"
  );
};
