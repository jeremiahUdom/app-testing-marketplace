import { Clock } from 'lucide-react'
import { AvailableCampaign } from '../../types/campaign'
import { formatTimeAgo } from '../../lib/helpers/formatTimeAgo'
import AppIcon from './app-icon'
import TesterProgress from '../campaign-details/tester-progress'

interface Props {
  campaign: AvailableCampaign
}

const CampaignCard = ({campaign}: Props) => {
  const datePosted = formatTimeAgo(campaign.createdAt)

  return (
    <div className="bg-surface border border-border-soft rounded-lg p-4 hover:border-primary/40 transition-colors flex flex-col gap-4 cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <AppIcon 
            appIconUrl={campaign.appIconUrl}
            appName={campaign.appName}
          />

          <div>
            <h3 className="font-medium text-foreground">
              {campaign.appName}
            </h3>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {campaign.description}
      </p>

      <TesterProgress 
        testersJoined={campaign.testersJoined}
        testersNeeded={campaign.testersNeeded}
      />

      {/* Footer: reward + posted time */}
      <div className="flex items-center justify-between text-sm">
        <p className="flex items-center gap-1.5 text-primary font-medium">
          +{campaign.creditsDeposited} cr / tester
        </p>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <p className=''>{datePosted}</p>
        </span>
      </div>
    </div>
  )
}

export default CampaignCard