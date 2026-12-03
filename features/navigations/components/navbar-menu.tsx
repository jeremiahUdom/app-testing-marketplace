
"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import ProfileMenu from "./profile-menu"

type NavbarMenuProps = {
  profile: {
    email: string
    avatarUrl: string | null
  } | null
}

const navbarLinks = [
  { href: "/", label: "Home" },
  { href: "/campaigns", label: "Campaigns" },
]

const NavbarMenu = ({ profile }: NavbarMenuProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <>
      {/* Desktop navigation */}
      <div className="hidden items-center gap-7 md:flex">
        <nav aria-label="Main navigation" className="flex items-center gap-5">
          {navbarLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {profile && (
          <Button render={<Link href="/dashboard" />} nativeButton={false}>
            Go to Dashboard
          </Button>
        )}

        {profile ? (
          <ProfileMenu profile={profile} />
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>

            <Button variant="outline" render={<Link href="/signup" />} nativeButton={false}>
              Sign up
            </Button>
          </div>
        )}
      </div>

      {/* Mobile navigation controls */}
      <div className="flex items-center gap-2 md:hidden">
        {profile && <ProfileMenu profile={profile} />}

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={
            mobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? (
            <X aria-hidden="true" />
          ) : (
            <Menu aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Mobile navigation menu */}
      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-border bg-background px-5 py-5 shadow-lg md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1"
          >
            {navbarLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}

            {profile && (
              <Button
                className="mt-2 w-full"
                render={<Link href="/dashboard" onClick={closeMenu} />}
                nativeButton={false}
              >
                Go to Dashboard
              </Button>
            )}

            {!profile && (
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-4">
                <Button
                  variant="outline"
                  render={<Link href="/login" onClick={closeMenu} />}
                  nativeButton={false}
                >
                  Log in
                </Button>

                <Button
                  render={<Link href="/signup" onClick={closeMenu} />}
                  nativeButton={false}
                >
                  Sign up
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </>
  )
}

export default NavbarMenu