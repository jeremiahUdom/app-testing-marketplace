
import { Skeleton } from "@/components/ui/skeleton"

const CampaignsLoading = () => {
  return (
    <main className="mx-auto my-0 flex w-full max-w-7xl flex-1 flex-col gap-8 py-10 sm:py-16">
      {/* Page heading */}
      <header className="flex max-w-2xl flex-col gap-3">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-9 w-56" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-full max-w-lg" />
          <Skeleton className="h-4 w-4/5 max-w-md" />
        </div>
      </header>

      {/* Campaign cards */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <li
            key={index}
            className="flex min-h-64 flex-col rounded-xl border border-border bg-card"
          >
            <div className="flex flex-col gap-4 px-5 pt-5">
              <Skeleton className="size-14 rounded-2xl" />
              <Skeleton className="h-5 w-3/4" />
            </div>

            <div className="flex-1 space-y-2 px-5 pt-5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>

            <div className="px-5 py-4">
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default CampaignsLoading
