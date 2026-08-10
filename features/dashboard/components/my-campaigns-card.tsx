import React from 'react'
import Card from './card'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import MyCampaign from './my-campaign-item'
import EmptyState from './empty-state'

const MyCampaignsCard = () => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span>
          <p className="font-semibold text-foreground text-base">My Campaigns</p>
          <p className="text-muted-foreground text-sm">Campaigns you created</p>
        </span>
        <span>
          <Link href="/" className="flex items-center gap-1 text-sm text-primary font-medium hover:text-primary/80 transition-all">
            View all
            <ChevronRight />
          </Link>
        </span>
      </div>

      <div className="flex-1 flex">
        {/* <MyCampaign /> */}
        <EmptyState 
          title="No campaigns yet"
          description="You haven't created any campaigns yet. Create your first campaign to get started!"
          path='/campaigns/create'
        />
      </div>
    </Card>
  )
}

export default MyCampaignsCard