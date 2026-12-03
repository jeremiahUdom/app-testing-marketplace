"use client";

import { useActionState } from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/app-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  resendConfirmation,
  type ResendConfirmationState,
} from "@/features/auth/actions/resend-confirmation";

const initialState: ResendConfirmationState = {
  status: "idle",
};

const ResendConfirmationForm = () => {
  const [state, formAction, isPending] = useActionState(
    resendConfirmation,
    initialState
  );

  return (
    <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
      <div className="w-full max-w-sm">
        <div className="mb-9 flex items-center gap-3 lg:hidden">
          <AppLogo />
          <span className="text-lg font-semibold tracking-tight">Testas</span>
        </div>

        {state.status === "success" ? (
          <div
            className="rounded-lg border border-border bg-muted/40 p-5 text-center"
            role="status"
          >
            <h1 className="font-semibold">Check your email</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {state.message}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              If you don&apos;t see the email, check your spam or junk folder.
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
                Resend confirmation email
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Enter your email address and we&apos;ll send another confirmation
                link if your account needs one.
              </p>
            </div>

            <form action={formAction} className="mt-8 space-y-5">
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
                  ? "Sending confirmation email..."
                  : "Send confirmation email"}
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              <Link
                href="/login"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Back to sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default ResendConfirmationForm;