import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import React from 'react'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth")
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id
    },
    select: {
      id: true,
      username: true,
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
    // <>
    //   <main className="flex flex-col flex-1 min-h-screen md:flex-row bg-background">
    //     <Sidebar 
    //       userId={user.id}
    //       userName={user.username}
    //       userImage={user.image}
    //     />
        
    //     <div className="md:ml-64">
    //       {children}
    //     </div>
    //   </main>
    // </>
    <SidebarProvider>
      <AppSidebar 
        userId={user.id}
        userName={user.username}
        userImage={user.image}
      />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}

export default DashboardLayout