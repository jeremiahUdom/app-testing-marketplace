
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"

const Cta = () => {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border border-border bg-card p-7 sm:p-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Start where you are
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Ready to discover apps to test or share your own?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Explore apps looking for testers or publish your own campaign and invite others to try it.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button variant="outline" render={<Link href="/campaigns" />} nativeButton={false}>
            Explore campaigns
          </Button>
          <Button render={<Link href="/create-campaign" />} nativeButton={false}>
            Publish a campaign
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Cta
