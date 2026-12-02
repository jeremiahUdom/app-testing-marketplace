
import { Skeleton } from "@/components/ui/skeleton"

const JoinedCampaignDetailsLoading = () => {
  return (
    <main className="mx-auto my-0 flex w-full max-w-6xl flex-1 flex-col space-y-6 p-6 md:p-8">
      {/* Campaign overview and testing link */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section className="flex gap-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <Skeleton className="size-20 shrink-0 rounded-xl sm:size-24" />

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-7 w-3/4 max-w-sm" />
            <Skeleton className="h-4 w-full max-w-lg" />
            <Skeleton className="h-4 w-2/3 max-w-md" />
          </div>
        </section>

        <aside>
          <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <Skeleton className="size-10 rounded-xl" />
            <Skeleton className="mt-5 h-6 w-32" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-4/5" />
            <Skeleton className="mt-6 h-11 w-full rounded-md" />
          </section>
        </aside>
      </div>

      {/* Campaign instructions */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-8">
        <Skeleton className="h-6 w-48" />

        <div className="mt-6 space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </section>

      {/* Developer contact */}
      <section className="rounded-2xl border border-border bg-card px-5 py-7 sm:px-8 sm:py-9">
        <div className="flex items-start gap-4">
          <Skeleton className="size-10 shrink-0 rounded-xl" />

          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
      </section>

      {/* Participation actions */}
      <section className="flex flex-wrap gap-3">
        <Skeleton className="h-10 w-36 rounded-md" />
        <Skeleton className="h-10 w-36 rounded-md" />
      </section>
    </main>
  )
}

export default JoinedCampaignDetailsLoading
