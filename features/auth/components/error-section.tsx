import AppLogo from '@/components/ui/app-logo'
import React from 'react'
import { ErrorContent } from '../constants/error-content'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const ErrorSection = ({
  error
}: {
  error: ErrorContent
}) => {
  return (
    <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
      <div className="w-full max-w-sm">
        <div className="mb-9 flex items-center gap-3 lg:hidden">
          <AppLogo />
          <span className="text-lg font-semibold tracking-tight">Testas</span>
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {error.title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {error.message}
          </p>
        </div>

        <nav className="mt-8 space-y-3" aria-label="Authentication options">
          <Link
            href="/login"
            className={cn(buttonVariants({ size: "lg" }), "h-11 w-full")}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 w-full"
            )}
          >
            Create an account
          </Link>
          <Link
            href="/forgot-password"
            className="block text-center text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </nav>
      </div>
    </section>
  )
}

export default ErrorSection