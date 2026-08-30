import { RecentActivity } from '@/features/campaigns/types/campaign'
import EmptyState from './empty-state'
import RecentActivityItem from './recent-activity-item'

type Props = {
  activities: RecentActivity[]
}

const RecentActivityList = ({ activities }: Props) => {
  if (activities.length === 0) {
    return (
      <EmptyState
        title="No recent activity"
        description="Your recent activity will appear here."
      />
    )
  }

  return (
    <ul className="flex flex-col flex-1">
      {activities.map((activity) => (
        <RecentActivityItem
          key={activity.id}
          activity={activity}
        />
      ))}
    </ul>
  )
}

export default RecentActivityList