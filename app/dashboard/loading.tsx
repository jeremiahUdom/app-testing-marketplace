import { Skeleton } from "@/components/ui/skeleton"

const loading = () => {
  return (
    <div className="w-full flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr_1fr] px-6 pb-6">
      {/* Left column */}
      <div className="flex flex-col order-2 flex-1 lg:order-1 space-y-6 min-w-0">

        {/* My Campaigns */}
        <div className="rounded-xl border p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-36" />
            </div>

            <Skeleton className="h-5 w-20" />
          </div>

          <div className="flex flex-col gap-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>

        {/* Joined Campaigns */}
        <div className="rounded-xl border p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-4 w-32" />
            </div>

            <Skeleton className="h-5 w-20" />
          </div>

          <div className="flex flex-col gap-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>

      </div>

      {/* Right column */}
      <div className="flex flex-col order-1 flex-1 lg:order-2 space-y-6 min-w-0">

        {/* Quick Actions */}
        <div className="rounded-xl border p-6">
          <Skeleton className="h-5 w-28" />

          <div className="flex flex-col gap-2 mt-4">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border p-6 flex flex-col">
          <Skeleton className="h-5 w-32 mb-4" />

          <div className="flex flex-col gap-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default loading