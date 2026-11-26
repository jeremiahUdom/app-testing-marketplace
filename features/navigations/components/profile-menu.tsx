
"use client"

import { LogOut } from "lucide-react"
import { logout } from "@/features/auth/actions/logout"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Avatar from "./avatar"

type ProfileMenuProps = {
  profile: {
    email: string
    avatarUrl: string | null
  }
}

const ProfileMenu = ({ profile }: ProfileMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Open account menu"
            className="rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        }
      >
        <Avatar email={profile.email} avatarUrl={profile.avatarUrl} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64 p-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2">
            <Avatar email={profile.email} avatarUrl={profile.avatarUrl} />

            <span className="min-w-0">
              <span className="block text-xs font-normal text-muted-foreground">
                Signed in as
              </span>

              <span className="block truncate text-sm font-medium text-foreground">
                {profile.email}
              </span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" className="p-0">
          <form action={logout} className="w-full">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileMenu