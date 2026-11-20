
import { cookies } from "next/headers";
import { type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getErrorCode } from "@/features/auth/helpers/get-error-codes";
import { EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { confirmationSchema } from "@/features/auth/schemas/auth-parameters-schema";

export const redirectToRoutes = {
  signup: "/dashboard",
  email: "/dashboard",
  recovery: "/reset-password",
} satisfies Partial<Record<EmailOtpType, string>>;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const parsedParameters = confirmationSchema.safeParse({ token_hash: tokenHash, type });

  if (!parsedParameters.success) {
    console.error("Email confirmation failed: missing or invalid parameters");

    redirect("/auth/error?code=verification_failed");
  }
  
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.verifyOtp({
    token_hash: parsedParameters.data.token_hash,
    type: parsedParameters.data.type,
  });

  if (error) {
    console.error("Auth confirmation failed:", error.message);
    
    const errorCode = getErrorCode(error.code);
    redirect(`/auth/error?code=${errorCode}`);
  }

  const redirectTo = redirectToRoutes[parsedParameters.data.type];
  redirect(redirectTo);
}
