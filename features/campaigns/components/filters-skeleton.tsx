import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

const FiltersSkeleton = () => {
  return (
    <div className="flex items-center gap-1 rounded-md border p-1">
      <Skeleton className="h-9 w-14" />
      <Skeleton className="h-9 w-18" />
      <Skeleton className="h-9 w-24" />
      <Skeleton className="h-9 w-24" />
    </div>
  )
}

export default FiltersSkeleton