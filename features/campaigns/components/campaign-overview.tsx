
import Image from "next/image"
import { AppWindow } from "lucide-react"

type CampaignOverviewProps = {
  appName: string | null
  appIconUrl: string | null
  description: string | null
  label: string
}

const CampaignOverview = ({
  appName,
  appIconUrl,
  description,
  label,
}: CampaignOverviewProps) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative overflow-hidden border-b border-border bg-muted/50 px-5 py-8 sm:px-8 sm:py-10">
        <div
          className="absolute -top-16 -right-12 size-48 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-primary/10 text-primary ring-1 ring-primary/20">
            {appIconUrl ? (
              <Image
                src={appIconUrl}
                alt={`${appName} app icon`}
                width={80}
                height={80}
                className="size-full object-cover"
                priority
                unoptimized
              />
            ) : (
              <AppWindow className="size-8" aria-hidden="true" />
            )}
          </div>

          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-medium tracking-[0.18em] text-primary uppercase">
              {label}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {appName}
            </h1>
          </div>
        </div>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
          About the app
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
    </section>
  )
}

export default CampaignOverview
