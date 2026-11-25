import Image from "next/image"
import Link from "next/link"
import {
  AppWindow,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  ExternalLink,
  Play,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const campaign = {
  appName: "FocusLoop",
  appIconUrl: "https://api.dicebear.com/9.x/shapes/svg?seed=focusloop",
  description:
    "FocusLoop is a calm, distraction-free focus timer designed to make deep work feel more achievable. Build a rhythm that suits your day with flexible sessions, gentle prompts, and a simple space to reflect on what helped you concentrate.",
  testingLink: "https://play.google.com/store/apps/details?id=com.example.focusloop",
  instructions: [
    "Install the app from the Google Play testing link and complete the welcome flow.",
    "Create a focus session and let the timer run for at least five minutes.",
    "Pause, resume, and finish the session to confirm each control responds as expected.",
    "Review the session summary and explore the daily reflection prompt.",
  ],
}

export default function CampaignDetailsPage() {
  return (
    <main className="w-full max-w-6xl flex-1 py-8 sm:py-12 lg:py-16">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to campaigns
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative overflow-hidden border-b border-border bg-muted/50 px-5 py-8 sm:px-8 sm:py-10">
            <div className="absolute -top-16 -right-12 size-48 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-primary/10 text-primary ring-1 ring-primary/20">
                {campaign.appIconUrl ? (
                  <Image
                    src={campaign.appIconUrl}
                    alt={`${campaign.appName} app icon`}
                    width={80}
                    height={80}
                    className="size-full object-cover"
                    priority
                  />
                ) : (
                  <AppWindow className="size-8" aria-hidden="true" />
                )}
              </div>
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-medium tracking-[0.18em] text-primary uppercase">
                  Testing opportunity
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {campaign.appName}
                </h1>
              </div>
            </div>
          </div>

          <div className="px-5 py-7 sm:px-8 sm:py-9">
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">About the app</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              {campaign.description}
            </p>
          </div>
        </section>

        <aside className="lg:sticky lg:top-6">
          <Card className="border-primary/20 bg-primary/[0.03] py-0 shadow-sm">
            <CardContent className="p-5 sm:p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Play className="size-4 fill-current" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-foreground">Ready to test?</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Open the testing link, follow the steps, then join when you&apos;re ready.
              </p>
              <div className="mt-6 grid gap-2">
                <Button
                  size="lg"
                  className="w-full"
                  render={
                    <a
                      href={campaign.testingLink}
                      target="_blank"
                      rel="noreferrer noopener"
                    />
                  }
                  nativeButton={false}
                >
                  Open testing link
                  <ExternalLink data-icon="inline-end" aria-hidden="true" />
                </Button>
                <Button type="button" variant="outline" size="lg" className="w-full">
                  Join campaign
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-card px-5 py-7 sm:mt-8 sm:px-8 sm:py-9">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <ClipboardCheck className="size-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">Your test plan</p>
              <h2 className="mt-1 text-xl font-semibold text-foreground">Testing instructions</h2>
            </div>
          </div>

          <ol className="mt-7 space-y-0">
            {campaign.instructions.map((instruction, index) => (
              <li key={instruction} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 pb-6 last:pb-0">
                <div className="relative flex justify-center">
                  {index < campaign.instructions.length - 1 && (
                    <span className="absolute top-10 bottom-0 w-px bg-border" aria-hidden="true" />
                  )}
                  <span className="z-10 flex size-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                </div>
                <div className="pt-1.5">
                  <p className="text-sm leading-6 text-foreground sm:text-base">{instruction}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex items-start gap-3 rounded-xl bg-muted/60 p-4 text-sm leading-6 text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Follow each step in order so your testing experience is consistent and helpful.
          </div>
        </div>
      </section>
    </main>
  )
}
