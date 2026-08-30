import { RecentActivity } from '@/features/campaigns/types/campaign'
import { getActivityMessage } from '../lib/helpers/getActivityMessage'
import { formatTimeAgo } from '@/features/campaigns/lib/helpers/formatTimeAgo'

type Props = {
  activity: RecentActivity
}

const RecentActivityItem = ({ activity }: Props) => {
  const activityMessage = getActivityMessage(activity)
  const timeAgo = formatTimeAgo(activity.createdAt)

  return (
    <li className="flex justify-between items-center w-full py-2 px-2 cursor-pointer hover:bg-secondary/50 transition-colors rounded-sm">
      <span className="min-w-0 flex-1">
        <p className="text-sm text-foreground wrap-break-word">
          {activityMessage}
        </p>
      </span>
      <span className="shrink-0">
        <p className='text-xs text-muted-foreground whitespace-nowrap'>
          {timeAgo}
        </p>
      </span>
    </li>
  )
}

export default RecentActivityItem