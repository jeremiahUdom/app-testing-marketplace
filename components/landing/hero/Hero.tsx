import Link from "next/link"
import { ArrowUpRight, ClipboardList, Search } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Android testing, made clearer</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
            Bring the right testers to your Android app.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            TMA connects developers running Google Play tests with people ready to discover, join, and test new apps.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" render={<Link href="/campaigns" />} nativeButton={false}>
              Explore campaigns
              <Search data-icon="inline-end" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg" render={<Link href="/create-campaign" />} nativeButton={false}>
              Publish a campaign
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ClipboardList className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Campaign brief</p>
                <p className="text-xs text-muted-foreground">A focused way to start testing</p>
              </div>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">Open</span>
          </div>
          <div className="space-y-4 pt-5">
            <div className="rounded-lg border border-border bg-background p-4">
              <p className="text-xs font-medium text-muted-foreground">APP</p>
              <p className="mt-1 text-sm font-semibold text-foreground">Your Android app</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-4">
                <p className="text-xs font-medium text-muted-foreground">STEP 1</p>
                <p className="mt-1 text-sm font-medium text-foreground">Publish</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-xs font-medium text-muted-foreground">STEP 2</p>
                <p className="mt-1 text-sm font-medium text-foreground">Join & test</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
