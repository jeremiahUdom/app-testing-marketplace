import React from 'react'
import { ChevronsUpDown, CircleUserRound, LogOut } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import Image from 'next/image'
import { signOut } from '@/auth'
import { handleSignout } from '@/app/actions/auth'

type UserPreviewProps = {
  user?: {
    username: string | null,
    email: string,
    image: string | null,
  } | null
  compactOnMobile?: boolean
}

const UserPreview = ({user, compactOnMobile = false}: UserPreviewProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={
        <button
          className="flex items-center gap-2 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        />
      }>
        {
          user?.image ?
          <Image
          src={user.image}
          alt="Profile Picture"
          width={30}
          height={30}
          className='rounded-full'
        />
          :
          <CircleUserRound className="size-8 text-muted-foreground" />
        }

        <span 
          className={`min-w-0 flex-1 text-left leading-tight ${
            compactOnMobile ? "hidden sm:grid" : "grid"
          }`}
        >
          <p className="text-sm text-foreground">Hello, {user?.username}</p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </span>

        <ChevronsUpDown
          className={`ml-auto size-4 shrink-0 opacity-50 ${
            compactOnMobile ? "hidden sm:block" : ""
          }`}
        />
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        className="w-[--radix-popper-anchor-width]"
        align="end"
      >
        <DropdownMenuGroup>
          <DropdownMenuItem 
            className="text-destructive"
            variant={"destructive"}
          >
            <form action={handleSignout}>
              <button type="submit" className="flex w-full items-center">
                <LogOut className="mr-2 size-4" />
                <span>Logout</span>
              </button>
            </form>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserPreview