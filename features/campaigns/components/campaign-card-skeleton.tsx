// features/campaigns/components/CampaignCardSkeleton.tsx
import { Skeleton } from '@/components/ui/skeleton'

const CampaignCardSkeleton = () => {
  return (
    <div className="bg-surface border border-border-soft rounded-lg p-4 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div>
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
      </div>

      {/* Testers / slots */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between text-sm">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-3.5 w-16" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
      </div>

      {/* Footer: reward + posted time */}
      <div className="flex items-center justify-between text-sm">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  )
}

export default CampaignCardSkeleton