import { auth } from '@/auth'
import Header from '@/features/campaigns/components/layout/header'
import { prisma } from '@/lib/prisma'
import React from 'react'

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const session = await auth();
  let user = null;

  if (session?.user) {
    user = await prisma.user.findUnique({
      where: {
        id: session.user.id
      },
      select: {
        username: true,
        email: true,
        image: true,
      }
    })
  }

  return (
    <main className='flex flex-1 min-h-screen flex-col'>
      <Header 
        user={user}
      />
      <div className="flex flex-1 pt-10 px-6">
        {children}
      </div>
    </main>
  )
}

export default DashboardLayout