import AppLogo from '@/components/ui/AppLogo'
import GoogleSignupButton from '@/components/ui/GoogleSignupButton'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'
import PasswordField from './password-field'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const content = {
  login: {
    title: "Welcome back",
    description: "Sign in to manage your testing campaigns and feedback.",
    submitLabel: "Sign in",
    prompt: "New to Testas?",
    promptLink: "Create an account",
    promptHref: "/signup",
  },
  signup: {
    title: "Create your account",
    description: "Start collecting the feedback that moves your app forward.",
    submitLabel: "Create account",
    prompt: "Already have an account?",
    promptLink: "Sign in",
    promptHref: "/login",
  },
} as const

const AuthForm = ({
  mode,
}: {
  mode: "login" | "signup"
}) => {
  const screenContent = content[mode]
  const isSignup = mode === "signup"

  return (
    <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
      <div className="w-full max-w-sm">
        <div className="mb-9 flex items-center gap-3 lg:hidden">
          <AppLogo />
          <span className="text-lg font-semibold tracking-tight">Testas</span>
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {screenContent.title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {screenContent.description}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <GoogleSignupButton
            type="button"
            className="h-11 w-full border border-input bg-background text-foreground shadow-sm hover:bg-muted"
          />

          <div className="flex items-center gap-3" aria-hidden="true">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                className="h-11"
              />
            </div>

            <PasswordField
              id="password"
              label="Password"
            />
          </div>

          {mode === "login" && (
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Forgot password?
              </Link>
            </div>
          )}

          <Button type="button" size="lg" className="h-11 w-full">
            {screenContent.submitLabel}
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {screenContent.prompt}{" "}
          <Link
            href={screenContent.promptHref}
            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            {screenContent.promptLink}
          </Link>
        </p>

        {isSignup && (
          <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
            By creating an account, you agree to our Terms of Service and Privacy
            Policy.
          </p>
        )}
      </div>
    </section>
  )
}

export default AuthForm