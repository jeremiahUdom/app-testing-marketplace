
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name, email, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <SidebarProvider>
      <AppSidebar
        userId={user.id}
        userName={profile?.display_name ?? "User"}
        userImage={profile?.avatar_url ?? ""}
        userEmail={profile?.email ?? user.email ?? ""}
      />

      <main className="flex flex-1 h-screen min-h-0 min-w-0 flex-col">
        <header className="shrink-0 flex h-16 w-full items-center px-4">
          <SidebarTrigger />

          <div className="flex-1 flex justify-end">
            <div className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary">
              0 cr
            </div>

            <Button render={<Link href="/campaigns/create" />} nativeButton={false} >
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
