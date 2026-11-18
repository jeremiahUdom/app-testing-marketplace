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
import AppLogo from "./ui/AppLogo"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ChevronsUpDown,
  CircleUserRound,
  LogOut,
} from "lucide-react"
import { SIDEBAR_GROUPS } from "@/features/dashboard/constant/SideBarLinks";
import Link from "next/link";
import Image from "next/image";
import { logout } from "@/features/auth/actions/logout";

export function AppSidebar({
  userName,
  userImage,
  userEmail
}: {
  userId: string;
  userName: string;
  userImage: string | null;
  userEmail: string | null;
}) {
  const handleSignout = async () => {
    "use server"
    await logout()
  }

  return (
    <Sidebar className="bg-card">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <AppLogo />
          <span className="text-xl font-bold">TestMyApp</span>
        </div>     
      </SidebarHeader>

      <SidebarContent>
        {SIDEBAR_GROUPS.map((group) => (
          <SidebarGroup key={group.id}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      render={
                        <Link href={item.href} className="flex items-center gap-2" />
                      }
                    >
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={
                <SidebarMenuButton 
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                />
              }>
                {
                  userImage ?
                  <Image
                  src={userImage}
                  alt="Profile Picture"
                  width={30}
                  height={30}
                  className='rounded-full'
                />
                  :
                  <CircleUserRound className="size-8 text-muted-foreground" />
                }

                <span className="grid flex-1 text-left leading-tight min-w-0">
                  <p className="text-sm text-foreground">@{userName}</p>
                  <p className="text-xs text-muted-foreground">{userEmail}</p>
                </span>
                <ChevronsUpDown className="ml-auto size-4 shrink-0 opacity-50" />
              </DropdownMenuTrigger>
              
              <DropdownMenuContent 
                className="w-[--radix-popper-anchor-width]"
                align="end"
              >
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    className="text-destructive"
                    variant="destructive"
                  >
                    <form action={logout} className="w-full">
                      <button
                        type="submit"
                        className="flex w-full items-center"
                      >
                        <LogOut className="mr-2 size-4" />
                        <span>Logout</span>
                      </button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}