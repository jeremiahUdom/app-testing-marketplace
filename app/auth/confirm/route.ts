import { type EmailOtpType } from '@supabase/supabase-js'
import { NextResponse, type NextRequest } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null
  const next = searchParams.get('next') ?? '/dashboard'

  if (token_hash && type) {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    })

    if (!error) {
      // Only allow redirects to paths within this application.
      const destination = next.startsWith("/") && !next.startsWith("//")
        ? next
        : "/dashboard";

      return NextResponse.redirect(new URL(destination, request.url));
    }
  }

  // redirect the user to an error page with some instructions
  return NextResponse.redirect(
    new URL("/login?error=verification", request.url)
  );
}