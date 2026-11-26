import { ClipboardPlus, SearchCheck } from "lucide-react"

export default function HowItWorks() {
  return (
    <section className="border-y border-border bg-muted/35 px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">How it works</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Two clear ways to take part.</h2>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <article className="border border-border bg-card p-6 sm:p-7">
            <ClipboardPlus className="size-6 text-primary" aria-hidden="true" />
            <h3 className="mt-5 text-lg font-semibold text-foreground">Publish a campaign</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Share your Android app, explain what needs testing, and make the right instructions easy to follow.</p>
          </article>
          <article className="border border-border bg-card p-6 sm:p-7">
            <SearchCheck className="size-6 text-primary" aria-hidden="true" />
            <h3 className="mt-5 text-lg font-semibold text-foreground">Join a campaign</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Browse available apps, find a campaign that interests you, and take part in its Google Play test.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
