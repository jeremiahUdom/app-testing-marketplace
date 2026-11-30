
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("email, avatar_url")
    .eq("id", user?.id ?? "")
    .maybeSingle();

  return (
    <SidebarProvider>
      <AppSidebar
        userImage={profile?.avatar_url ?? ""}
        userEmail={profile?.email ?? user?.email ?? ""}
      />

      <main className="flex flex-1 h-screen min-h-0 min-w-0 flex-col">
        <header className="flex h-16 w-full shrink-0 items-center px-4">
          <SidebarTrigger />

          <div className="flex flex-1 justify-end">
            <Button
              render={<Link href="/create-campaign" />}
              nativeButton={false}
            >
              <Plus className="size-4" />
              Create Campaign
            </Button>
          </div>
        </header>

        {children}
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
