import { UserActivity } from '@/features/campaigns/types/campaign'
import { getActivityMessage } from '../lib/helpers/getActivityMessage'
import { formatTimeAgo } from '@/features/campaigns/lib/helpers/formatTimeAgo'

type Props = {
  activity: UserActivity
}

const RecentActivityItem = ({ activity }: Props) => {
  const activityMessage = getActivityMessage(activity)
  const timeAgo = formatTimeAgo(activity.createdAt)

  return (
    <li className="flex justify-between items-center w-full py-2 cursor-pointer hover:bg-secondary/50 transition-all rounded-sm hover:px-2">
      <span className="min-w-0 flex-1">
        <p className="text-sm text-foreground">
          {activityMessage}
        </p>
      </span>
      <span>
        <p className='text-xs text-muted-foreground'>
          {timeAgo}
        </p>
      </span>
    </li>
  )
}

export default RecentActivityItem