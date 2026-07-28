import { auth, signIn } from '@/auth'
import AppLogo from '@/components/ui/AppLogo'
import GoogleSignupButton from '@/components/ui/GoogleSignupButton'
import { redirect } from 'next/navigation'

const page = async () => {
  const session = await auth()

  if (session?.user) {
    redirect("/dashboard")
  }

  const handleAuth = async () => {
    "use server"
    await signIn("google", { redirectTo: "/dashboard" })
  }
  
  return (
    <main className='flex flex-col flex-1 bg-background items-center justify-center px-4'>
      <div className='w-full max-w-sm flex flex-col items-center text-center'>
        <AppLogo />

        <div className='mt-6'>
          <p className='text-xl font-semibold text-foreground'>Welcome to Testas</p>
          <p className='mt-1 text-sm text-muted'>
            Sign in to create campaigns and earn credits
          </p>
        </div>

        <div className='mt-8 w-full rounded-xl border border-border bg-card p-6'>
          <form action={handleAuth}>
            <GoogleSignupButton fullWidth />
          </form>

          <p className='mt-4 text-xs text-muted'>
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