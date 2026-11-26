
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { oauthCallbackSchema } from "@/features/auth/schemas/oauth-callback-schema";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next");
  const safeNext =
    next &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.includes("\\")
      ? next
      : "/dashboard";

  const parsed = oauthCallbackSchema.safeParse({
    code,
  });

  if (!parsed.success) {
    console.error("Google authentication failed: missing or invalid authorization code");

    return NextResponse.redirect(
      new URL("/auth/error?code=oauth_failed", origin)
    );
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.exchangeCodeForSession(parsed.data.code);

  if (error) {
    console.error("Google authentication failed:", error.message);

    return NextResponse.redirect(
      new URL("/auth/error?code=oauth_failed", origin)
    );
  }

  return NextResponse.redirect(new URL(safeNext, origin));
}
