
import { cookies } from "next/headers"
import Link from "next/link"

import AppLogo from "@/components/ui/app-logo"
import { createClient } from "@/lib/supabase/server"
import NavbarMenu from "@/features/navigations/components/navbar-menu"

const Navbar = async () => {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  let profile: {
    email: string
    avatarUrl: string | null
  } | null = null

  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("email, avatar_url")
      .eq("id", user.id)
      .maybeSingle()

    profile = {
      email: data?.email ?? user.email ?? "",
      avatarUrl: data?.avatar_url ?? null,
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <AppLogo />
          <span className="text-base font-semibold tracking-tight text-foreground">
            TMA
          </span>
        </Link>

        <NavbarMenu profile={profile} />
      </nav>
    </header>
  )
}

export default Navbar