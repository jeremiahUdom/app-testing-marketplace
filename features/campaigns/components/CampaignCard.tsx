// features/campaigns/components/CampaignCard.tsx
import { Link2, Clock } from 'lucide-react'
import type { Campaign } from '../types/campaign'

interface CampaignCardProps {
  campaign: Campaign
}

const statusStyles: Record<Campaign['status'], string> = {
  active: 'bg-success/10 text-success',
  closed: 'bg-muted/10 text-muted',
  paused: 'bg-yellow-500/10 text-yellow-500',
}

const CampaignCard = ({ campaign }: CampaignCardProps) => {
  const {
    name,
    status,
    description,
    testersCount,
    testersGoal,
    slotsLeft,
    rewardPerTester,
    postedAt,
    avatarInitial,
    avatarColor,
  } = campaign

  const progressPercent = Math.min(100, (testersCount / testersGoal) * 100)

  return (
    <div className="bg-surface border border-border-soft rounded-2xl p-6 hover:border-primary/40 transition-colors">
      {/* Header: avatar, name, category, status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-full font-semibold text-foreground ${avatarColor}`}
          >
            {avatarInitial}
          </div>
          <div>
            <h3 className="font-semibold text-foreground leading-tight">{name}</h3>
          </div>
        </div>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusStyles[status]}`}
        >
          {status}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{description}</p>

      {/* Testers / slots */}
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
        <span>{testersCount} / {testersGoal} testers</span>
        <span>{slotsLeft} slots left</span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-background rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-primary rounded-full transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Footer: reward + posted time */}
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-success font-medium">
          <Link2 className="w-4 h-4" />
          +{rewardPerTester} cr / tester
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="w-4 h-4" />
          {postedAt}
        </span>
      </div>
    </div>
  )
}

export default CampaignCard