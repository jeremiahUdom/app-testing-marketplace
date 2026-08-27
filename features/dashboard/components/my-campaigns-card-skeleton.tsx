import CreatedCampaignTableSkeleton from "@/features/campaigns/components/created-campaign-table-skeleton"
import Card from "./card"
import { Skeleton } from "@/components/ui/skeleton"

const MyCampaignsCardSkeleton = () => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-36" />
        </div>

        <Skeleton className="h-5 w-20" />
      </div>

      <div className="flex-1">
        <CreatedCampaignTableSkeleton />
      </div>
    </Card>
  )
}

export default MyCampaignsCardSkeleton