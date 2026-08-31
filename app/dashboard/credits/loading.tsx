import { Skeleton } from "@/components/ui/skeleton"

const loading = () => {
  return (
    <div className="w-full flex flex-1 flex-col gap-6 px-6 pb-6">
      {/* Balance Card */}
      <div className="w-full bg-card rounded-md p-4 border border-border flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-24" />
        </div>

        <Skeleton className="h-10 w-28 rounded-md" />
      </div>

      {/* Credits History */}
      <div className="w-full bg-card rounded-md border border-border overflow-hidden">
        {/* Table Header */}
        <div className="border-b px-4 py-3">
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-12 ml-auto" />
          </div>
        </div>

        {/* Table Rows */}
        <div className="divide-y">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-3 gap-4 px-4 py-4"
            >
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-20 ml-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default loading