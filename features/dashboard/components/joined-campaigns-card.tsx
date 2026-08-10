import React from 'react'
import Card from './card'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import EmptyState from './empty-state'

const JoinedCampaignsCard = () => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span>
          <p className="font-semibold text-foreground text-base">Joined Campaigns</p>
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
        <EmptyState
          title="No joined campaigns yet"
          description="You haven't joined any campaigns yet. Join a campaign to get started!"
          path="/"
        />
      </div>
    </Card>
  )
}

export default JoinedCampaignsCard