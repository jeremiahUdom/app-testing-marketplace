import React from 'react'
import Card from './card'
import EmptyState from './empty-state'
import RecentActivityList from './recent-activity-list'
import { RecentActivity } from '@/features/campaigns/types/campaign'

const RecentActivityCard = async ({
  recentActivities
}:{
  recentActivities: RecentActivity[]
}) => {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground text-base">Recent Activity</h3>
      </div>

      <div className="flex-1 flex">
        {recentActivities.length === 0 ? (
          <div className="flex-1 py-4 lg:py-0">
            <EmptyState
              title="No recent activity"
              description="Your recent campaign activity will appear here."
            />
          </div>
        ) : (
          <RecentActivityList 
            activities={recentActivities}
          />
        )}
      </div>
    </Card>
  )
}

export default RecentActivityCard