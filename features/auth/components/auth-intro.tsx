import AppLogo from '@/components/ui/app-logo'
import { ShieldCheck, Sparkles } from 'lucide-react'
import React from 'react'

const AuthIntro = () => {
  return (
    <section className="relative hidden overflow-hidden bg-primary px-10 py-12 text-primary-foreground lg:flex lg:flex-col">
      <div
        aria-hidden="true"
        className="absolute -left-24 top-20 size-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 size-80 rounded-full border-28 border-white/10"
      />

      <div className="relative flex items-center gap-3">
        <AppLogo />
        <span className="text-lg font-semibold tracking-tight">Testas</span>
      </div>

      <div className="relative my-auto max-w-md">
        <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
          <Sparkles className="size-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium tracking-wide text-primary-foreground/75">
          BETTER APP DECISIONS, EARLIER
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
          Build with feedback you can trust.
        </h2>
        <p className="mt-5 max-w-sm text-base leading-7 text-primary-foreground/80">
          Bring your Android app to real testers, gather focused insights, and
          ship your next release with confidence.
        </p>
      </div>

      <div className="relative flex items-center gap-3 text-sm text-primary-foreground/80">
        <ShieldCheck className="size-5" aria-hidden="true" />
        <span>Purpose-built for closed testing teams.</span>
      </div>
    </section>
  )
}

export default AuthIntro