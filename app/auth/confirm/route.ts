
import { cookies } from "next/headers";
import { type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { getErrorCode } from "@/features/auth/helpers/get-error-codes";
import { isSupportedAuthType } from "@/features/auth/helpers/is-supported-auth-type";
import { customRedirect } from "@/features/auth/helpers/custom-redirect";
import { EmailOtpType } from "@supabase/supabase-js";

export const authDestinations = {
  signup: "/dashboard",
  email: "/dashboard",
  recovery: "/reset-password",
} satisfies Partial<Record<EmailOtpType, string>>;

export type SupportedAuthType = keyof typeof authDestinations;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  if (!tokenHash || !type) {
    return customRedirect(request, "/auth/error", "missing_parameters");
  }

  if (!isSupportedAuthType(type)) {
    return customRedirect(request, "/auth/error", "unsupported_type");
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type,
  });

  if (error) {
    console.error("Auth confirmation failed:", error.message);

    return customRedirect(request, "/auth/error", getErrorCode(error.code));
  }

  return customRedirect(request, authDestinations[type]);
}
