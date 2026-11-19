
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    console.error("Google authentication failed: missing code");

    return NextResponse.redirect(
      new URL("/auth/error?code=oauth_failed", origin)
    );
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("Google authentication failed:", error.message);

    return NextResponse.redirect(
      new URL("/auth/error?code=oauth_failed", origin)
    );
  }

  return NextResponse.redirect(new URL("/dashboard", origin));
}
