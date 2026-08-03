import { auth } from "@/auth"
import OnboardingModal from "@/features/dashboard/components/OnboardingModal"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

const page = async () => {
  const session = await auth()

  if (!session?.user) {
    redirect("/")
  }

  const user = await prisma.user.findUnique({where: {id: session.user.id}})

  if (!user?.username) {
    redirect("/onboarding")
  }

  return (
    <div className='w-full max-w-6xl mx-auto'>
      <p className="text-foreground">hello</p>
    </div>
  )
}

export default page