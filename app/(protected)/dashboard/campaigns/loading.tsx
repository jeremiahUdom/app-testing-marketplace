import { Skeleton } from "@/components/ui/skeleton"
import FiltersSkeleton from "@/features/campaigns/components/filters-skeleton"

const loading = () => {
  return (
    <div className='w-full min-h-0 flex flex-1 flex-col gap-6 px-6 pb-6'>
      <div className="space-y-1">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-64" />
      </div>
      
      <div className="w-full flex flex-1 gap-4 lg:gap-8 min-h-0">
        <div className='flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center'>
          <Skeleton className="h-10 w-32" />
          <FiltersSkeleton />
        </div>
        <Skeleton className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6" />
      </div>
    </div>
  )
}

export default loading