import React from 'react'
import Card from './card'
import EmptyState from './empty-state'

const RecentActivity = () => {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground text-base">Recent Activity</p>
      </div>
      <div className="flex-1 flex">
        <EmptyState 
          title="No recent activity"
          description="You haven't created any campaigns yet. Create your first campaign to get started!"
          path="/"
        />
      </div>
    </Card>
  )
}

export default RecentActivity