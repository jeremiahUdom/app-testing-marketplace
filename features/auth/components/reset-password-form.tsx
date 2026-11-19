import React, { useActionState } from 'react'
import PasswordField from "@/features/auth/components/password-field"
import { updatePassword, UpdatePasswordState } from '../actions/update-password'
import AppLogo from '@/components/ui/AppLogo'
import { Link } from 'lucide-react'
import { Button } from '@/components/ui/button'
  
const initialState: UpdatePasswordState = {
  status: "idle",
}

const ResetPasswordForm = () => {
  const [state, formAction, isPending] = useActionState(
    updatePassword,
    initialState
  )

  return (
    <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
      <div className="w-full max-w-sm">
        <div className="mb-9 flex items-center gap-3 lg:hidden">
          <AppLogo />
          <span className="text-lg font-semibold tracking-tight">Testas</span>
        </div>

        {state.status === "success" ? (
          <div className="rounded-lg border border-border bg-muted/40 p-5 text-center" role="status">
            <h1 className="font-semibold">Password updated</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Your password has been updated successfully.
            </p>
            <Link
              href="/login"
              className="mt-5 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Back to sign in
            </Link>
          </div>
        ) : (
          <>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                Set a new password
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Choose a strong password to keep your account secure.
              </p>
            </div>

            <form action={formAction} className="mt-8 space-y-5">
              <div className="space-y-3">
                <PasswordField
                  id="password"
                  name="password"
                  label="New password"
                  autoComplete="new-password"
                  error={state.errors?.password}
                />

                <div className="space-y-2 text-xs text-muted-foreground">
                  <p className="font-medium">Password requirements</p>
                  <ul className="space-y-1">
                    <li>At least 8 characters</li>
                    <li>One lowercase letter (a-z)</li>
                    <li>One uppercase letter (A-Z)</li>
                    <li>One number (0-9)</li>
                    <li>One special character (!@#$...)</li>
                  </ul>
                </div>
              </div>

              <PasswordField
                id="confirm-password"
                name="confirmPassword"
                label="Confirm new password"
                autoComplete="new-password"
                error={state.errors?.confirmPassword}
              />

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
                {isPending ? "Updating password..." : "Update password"}
              </Button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}

export default ResetPasswordForm