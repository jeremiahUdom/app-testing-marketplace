import { auth } from '@/auth'
import Form from '@/features/campaigns/components/form'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

const page = async () => {  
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
      email: true,
      image: true,
    }
  })

  if (!user) {
    redirect("/auth")
  }

  if (!user.username) {
    redirect("/onboarding")
  }
  
  return (
    <div className='flex-1 flex'>
      <div className="flex-1 max-w-3xl mx-auto">
        <Form />
      </div>
    </div>
  )
}

export default page