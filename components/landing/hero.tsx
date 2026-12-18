
import Link from "next/link"
import { ArrowUpRight, Search, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"

const Hero = () => {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            App testing, made clearer
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
            Discover apps to test. Share yours with others.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            TMA brings app creators and testers together. Explore apps looking
            for testers, or publish your own app for others to try.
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
          <div className="space-y-5 pt-5">
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Smartphone className="size-6 text-muted-foreground" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Your App</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Share your app with people ready to test
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground">About this campaign</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Invite people to try your app and help you improve the experience.
              </p>
            </div>

            <div className="rounded-lg border border-border p-4">
              <p className="text-xs font-semibold text-foreground">Getting started</p>
              <div className="mt-3 space-y-2.5">
                {[
                  "Join the testing campaign",
                  "Access and try the app",
                  "Follow the testing instructions",
                ].map((instruction, index) => (
                  <div key={instruction} className="flex items-center gap-2.5">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                      {index + 1}
                    </span>
                    <p className="text-xs text-muted-foreground">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
