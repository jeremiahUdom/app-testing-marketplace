
import { cookies } from "next/headers"
import Link from "next/link"

import AppLogo from "@/components/ui/AppLogo"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

const Footer = async () => {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <footer className="border-t border-border px-5 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <AppLogo />
          <div>
            <p className="text-sm font-semibold text-foreground">TMA</p>
            <p className="text-xs text-muted-foreground">
              Android app testing, together.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>

          <Link
            href="/campaigns"
            className="transition-colors hover:text-foreground"
          >
            Campaigns
          </Link>

          {user ? (
            <Button
              size="sm"
              render={<Link href="/dashboard" />}
              nativeButton={false}
            >
              Dashboard
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                render={<Link href="/signup" />}
                nativeButton={false}
              >
                Sign up
              </Button>

              <Link
                href="/login"
                className="transition-colors hover:text-foreground"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
