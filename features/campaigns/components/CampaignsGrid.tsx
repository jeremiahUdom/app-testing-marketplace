// features/campaigns/components/CampaignsGrid.tsx
import CampaignCard from './CampaignCard'
import type { Campaign } from '../types/campaign'

interface CampaignsGridProps {
  campaigns: Campaign[]
}

const CampaignsGrid = ({ campaigns }: CampaignsGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {campaigns.map((campaign) => (
        <CampaignCard key={campaign.id} campaign={campaign} />
      ))}
    </div>
  )
}

export default CampaignsGrid