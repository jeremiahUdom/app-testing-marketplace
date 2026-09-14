import { auth, signIn } from '@/auth'
import AppLogo from '@/components/ui/AppLogo'
import GoogleSignupButton from '@/components/ui/GoogleSignupButton'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>
}) => {
  const session = await auth()
  const { callbackUrl } = await searchParams

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
    })

    if (!user?.username) {
      redirect("/onboarding")
    }

    redirect(callbackUrl || "/dashboard")
  }

  const handleAuth = async () => {
    "use server"
    await signIn("google", { redirectTo: callbackUrl || "/onboarding" })
  }
  
  return (
    <main className='flex flex-col flex-1 bg-background items-center justify-center px-4'>
      <div className='w-full max-w-sm flex flex-col items-center text-center'>
        <AppLogo />

        <div className='mt-6'>
          <p className='text-xl font-semibold text-foreground'>Welcome to Testas</p>
          <p className='mt-1 text-sm text-muted-foreground'>
            Sign in to create campaigns and earn credits
          </p>
        </div>

        <div className='mt-8 w-full rounded-xl border border-border bg-card p-6'>
          <form action={handleAuth}>
            <GoogleSignupButton type={"submit"} />
          </form>

          <p className='mt-4 text-xs text-muted-foreground'>
            By continuing, you agree to our{' '}
            <a href='/terms' className='underline hover:text-foreground'>
              Terms
            </a>{' '}
            and{' '}
            <a href='/privacy' className='underline hover:text-foreground'>
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}

export default page