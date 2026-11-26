
import { Skeleton } from "@/components/ui/skeleton"

const CampaignDetailsLoading = () => {
  return (
    <main className="mx-auto my-0 flex w-full max-w-6xl flex-1 flex-col py-8 sm:py-12 lg:py-16">
      {/* Back link */}
      <Skeleton className="h-5 w-36" />

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* Campaign information */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border bg-muted/50 px-5 py-8 sm:px-8 sm:py-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <Skeleton className="size-20 shrink-0 rounded-3xl" />

              <div className="flex w-full max-w-2xl flex-col gap-3">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-9 w-3/4 max-w-sm" />
              </div>
            </div>
          </div>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <Skeleton className="h-4 w-28" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        </section>

        {/* Join campaign card */}
        <aside className="lg:sticky lg:top-6">
          <div className="rounded-xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6">
            <Skeleton className="size-10 rounded-xl" />
            <Skeleton className="mt-5 h-6 w-32" />

            <div className="mt-3 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>

            <Skeleton className="mt-6 h-11 w-full rounded-md" />
          </div>
        </aside>
      </div>

      {/* Testing instructions */}
      <section className="mt-6 rounded-2xl border border-border bg-card px-5 py-7 sm:mt-8 sm:px-8 sm:py-9">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-40" />
          </div>
        </div>

        <div className="mt-7 max-w-2xl space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex gap-4">
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2 pt-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>

        <Skeleton className="mt-7 h-16 w-full max-w-2xl rounded-xl" />
      </section>
    </main>
  )
}

export default CampaignDetailsLoading
