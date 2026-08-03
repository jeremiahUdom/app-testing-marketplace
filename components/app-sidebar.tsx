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
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SIDEBAR_GROUPS } from "@/features/dashboard/constant/SideBarLinks";
import Link from "next/link";
import Image from "next/image";
import { ChevronsUpDown } from "lucide-react";

export function AppSidebar({
  userId,
  userName,
  userImage,
}: {
  userId: string;
  userName: string;
  userImage: string | null;
}) {
  return (
    <Sidebar className="bg-card">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <AppLogo />
          <span className="text-xl font-bold">Testas</span>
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
              <DropdownMenuTrigger render={<ChevronsUpDown />}>
                <SidebarMenuButton>
                  <Image
                    src={userImage ?? `https://api.dicebear.com/10.x/lorelei/svg?seed=${userId}`}
                    alt={`${userName}'s Profile Picture`}
                    width={30}
                    height={30}
                    className='rounded-full'
                  />
                  <span className="text-sm text-foreground">
                    Hello, {userName}
                  </span>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}