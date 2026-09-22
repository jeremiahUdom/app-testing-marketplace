import Card from './card'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { CreatedCampaign } from '@/features/campaigns/types/campaign'
import CreatedCampaignTable from '@/features/campaigns/components/created-campaign-table'
import { Campaign } from '@/generated/prisma/client'

const MyCampaignsCard = ({
  myCampaigns
}:{
  myCampaigns: (Omit<Campaign, "description" | "creditsRemaining" | "createdAt" | "updatedAt" | "creatorId" | "googlePlayTestLink" | "testingPeriod"> & {
    testersJoined: number,
  })[]
}) => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span>
          <h3 className="font-semibold text-foreground text-base">My Campaigns</h3>
          <p className="text-muted-foreground text-sm">Campaigns you created</p>
        </span>
        <span>
          <Link href="/dashboard/campaigns?tab=created&filter=all" className="flex items-center gap-1 text-sm text-primary font-medium hover:text-primary/80 transition-all">
            View all
            <ChevronRight />
          </Link>
        </span>
      </div>

      <div className="flex-1 flex">
        <CreatedCampaignTable campaigns={myCampaigns} />
      </div>
    </Card>
  )
}

export default MyCampaignsCard