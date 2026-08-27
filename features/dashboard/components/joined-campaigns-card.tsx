import Card from './card'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { JoinedCampaign } from '@/features/campaigns/types/campaign'
import JoinedCampaignTable from '@/features/campaigns/components/joined-campaigns-table'

const JoinedCampaignsCard = ({
  joinedCampaigns
}:{
  joinedCampaigns: JoinedCampaign[]
}) => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span>
          <h3 className="font-semibold text-foreground text-base">Joined Campaigns</h3>
          <p className="text-muted-foreground text-sm">Campaigns you joined</p>
        </span>
        <span>
          <Link href="/" className="flex items-center gap-1 text-sm text-primary font-medium hover:text-primary/80 transition-all">
            View all
            <ChevronRight />
          </Link>
        </span>
      </div>
      <div className="flex-1 flex">
        <JoinedCampaignTable campaigns={joinedCampaigns} />
      </div>
    </Card>
  )
}

export default JoinedCampaignsCard