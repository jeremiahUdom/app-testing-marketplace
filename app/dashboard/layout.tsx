import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import React from 'react'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import Link from 'next/link'

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth")
  }

  const userId = session.user.id

  const user = await prisma.user.findUnique({
    where: {
      id: userId
    },
    select: {
      id: true,
      username: true,
      email: true,
      image: true,
    }
  })

  if (!user) {
    redirect("/")
  }

  if (!user.username) {
    redirect("/onboarding")
  }

  return (
    <SidebarProvider>
      <AppSidebar 
        userId={user.id}
        userName={user.username}
        userImage={user.image}
        userEmail={user.email}
      />
      <main className="flex flex-1 h-screen min-h-0 min-w-0 flex-col overflow-hidden">
        <header className="shrink-0 flex h-16 w-full items-center px-4">
          <SidebarTrigger />
          <div className="flex-1 flex justify-end">
            <div className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary">
              0 cr
            </div>
            
            <Button>
              <Link href="/campaigns/create">
                Create Campaign
              </Link>
            </Button>
          </div>
        </header>
        {children}
      </main>
    </SidebarProvider>
  )
}

export default DashboardLayout