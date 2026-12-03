
"use client"

import AppLogo from "@/components/ui/app-logo"
import GoogleSignupButton from "@/components/ui/google-signup-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import PasswordField from "./password-field"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useActionState } from "react"
import { signup } from "@/features/auth/actions/signup"
import EmailConfirmationMessage from "./email-confirmation-message"
import { login } from "../actions/login"

const initialState = {
  status: "idle" as const,
}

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

type AuthFormProps = {
  mode: "login" | "signup"
  next?: string
}

const AuthForm = ({
  mode,
  next,
}: AuthFormProps) => {
  const screenContent = content[mode]
  const isSignup = mode === "signup"

  const [signupState, signupAction, signupPending] = useActionState(
    signup,
    initialState
  )

  const [loginState, loginAction, loginPending] = useActionState(
    login,
    initialState
  )

  const state = isSignup ? signupState : loginState
  const formAction = isSignup ? signupAction : loginAction
  const isPending = isSignup ? signupPending : loginPending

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
          {isSignup && state.status === "success" ? (
            <EmailConfirmationMessage />
          ) : (
            <>
              <GoogleSignupButton next={isSignup ? undefined : next} />

              <div className="flex items-center gap-3" aria-hidden="true">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs font-medium text-muted-foreground">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <form action={formAction} className="space-y-5">
                {!isSignup && next && (
                  <input
                    type="hidden"
                    name="next"
                    value={next}
                  />
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="h-11"
                    required
                    aria-invalid={!!state.errors?.email}
                    aria-describedby={
                      state.errors?.email ? "email-error" : undefined
                    }
                  />

                  {state.errors?.email && (
                    <p
                      id="email-error"
                      className="text-xs text-destructive"
                      role="alert"
                    >
                      {state.errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <PasswordField
                    id="password"
                    name="password"
                    label="Password"
                    autoComplete={
                      isSignup ? "new-password" : "current-password"
                    }
                    error={state.errors?.password}
                  />

                  {isSignup && (
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <p className="font-medium">
                        Password requirements
                      </p>

                      <ul className="space-y-1">
                        <li>At least 8 characters</li>
                        <li>One lowercase letter (a-z)</li>
                        <li>One uppercase letter (A-Z)</li>
                        <li>One number (0-9)</li>
                        <li>One special character (!@#$...)</li>
                      </ul>
                    </div>
                  )}
                </div>

                {!isSignup && (
                  <div className="flex justify-end">
                    <Link
                      href="/forgot-password"
                      className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                )}

                {state.status === "error" && state.message && (
                  <p className="text-sm text-destructive" role="alert">
                    {state.message}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="h-11 w-full"
                  disabled={isPending}
                  aria-busy={isPending}
                >
                  {isPending
                    ? isSignup
                      ? "Creating account..."
                      : "Signing in..."
                    : screenContent.submitLabel}
                </Button>
              </form>
            </>
          )}
        </div>

        {!isSignup && (
          <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
            Recently created an account? Make sure you&apos;ve confirmed your email.{" "}
            <Link
              href="/resend-confirmation"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Resend confirmation email
            </Link>
          </p>
        )}

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {screenContent.prompt}{" "}
          <Link
            href={screenContent.promptHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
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
