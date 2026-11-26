
"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronsUpDown,
  CircleUserRound,
  LogOut,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import AppLogo from "./ui/AppLogo"
import { SIDEBAR_GROUPS } from "@/features/dashboard/constant/side-bar-links"
import { logout } from "@/features/auth/actions/logout"

type AppSidebarProps = {
  userImage: string | null
  userEmail: string | null
}

export function AppSidebar({
  userImage,
  userEmail,
}: AppSidebarProps) {
  const pathname = usePathname()
  const hasAvatar = Boolean(userImage?.trim())

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <AppLogo />
          <span className="text-base font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
            TestMyApp
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-2 px-2 py-4">
        {SIDEBAR_GROUPS.map((group) => (
          <SidebarGroup key={group.id} className="px-0">
            <SidebarGroupLabel className="px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(`${item.href}/`))

                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.title}
                        render={<Link href={item.href} />}
                        className="h-10 rounded-lg px-3 transition-colors"
                      >
                        <item.icon
                          className="size-[18px]"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    tooltip="Account"
                    className="rounded-lg data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  />
                }
              >
                {hasAvatar ? (
                  <Image
                    src={userImage!}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <CircleUserRound
                    className="size-8 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}

                <span className="grid min-w-0 flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-medium">
                    {userEmail || "Account"}
                  </span>
                </span>

                <ChevronsUpDown
                  className="ml-auto size-4 shrink-0 opacity-50"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                side="top"
                className="w-56"
              >
                <DropdownMenuItem
                  variant="destructive"
                  className="p-0"
                >
                  <form action={logout} className="w-full">
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2 px-2 py-1.5 text-left"
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      Sign out
                    </button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
