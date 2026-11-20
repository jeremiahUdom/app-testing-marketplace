
"use server";

import { cookies } from "next/headers";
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

  // validate email and password
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // if validation fails, return errors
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

  // create a Supabase client with the cookies from the request
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // sign up the user with Supabase
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  // if there's an error during signup, return an error state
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

  return {
    status: "success",
    message: "Account created! Check your email for the verification link.",
  };
}
