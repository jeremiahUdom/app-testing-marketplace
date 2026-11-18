// import AppLogo from '@/components/ui/AppLogo'
// import { auth } from '@/auth'
// import UsernameForm from '@/features/onboarding/components/UsernameForm'
// import { redirect } from 'next/navigation'
// import { z } from "zod"
// import { usernameValidator } from "@/lib/validation/username"
// import { prisma } from '@/lib/prisma'

// export const usernameSchema = z.object({
//   username: usernameValidator,
// });

// const page = async () => {
//   const session = await auth()

//   if (!session?.user?.id) {
//     redirect("/auth")
//   }

//   const userId = session.user.id

//   const user = await prisma.user.findUnique({ where: { id: userId }, select: { username: true } })
  
//   if (user?.username) {
//     redirect("/dashboard")
//   }

//   return (
//     <main className="flex flex-col flex-1 bg-background items-center justify-center px-4">
//       <div className="flex flex-col items-center gap-2 mb-8">
//         <AppLogo />
//         <h1 className="text-xl font-semibold text-foreground mt-2">
//           Choose your username
//         </h1>
//         <p className="text-sm text-zinc-400">
//           This is how other developers will see you
//         </p>
//       </div>

//       <div className="w-full max-w-sm bg-card border border-border-soft rounded-xl p-6">
//         <UsernameForm />
//       </div>
//     </main>
//   )
// }

// export default page

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page