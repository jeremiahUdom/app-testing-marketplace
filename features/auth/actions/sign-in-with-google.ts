"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export const signInWithGoogle = async (formData: FormData): Promise<void> => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const next = formData.get("next");

  const safeNext =
    typeof next === "string" &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.includes("\\")
      ? next
      : "/dashboard";

  const callbackUrl = new URL(
    "/auth/callback",
    process.env.NEXT_PUBLIC_BASE_URL
  );

  callbackUrl.searchParams.set("next", safeNext);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl.toString(),
    },
  });

  if (error || !data.url) {
    console.error("Google sign-in failed:", error?.message);
    redirect("/auth/error?code=oauth_failed");
  }

  redirect(data.url);
}