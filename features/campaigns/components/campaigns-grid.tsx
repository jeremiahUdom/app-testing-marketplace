import Link from 'next/link'
import { AvailableCampaign } from '../types/campaign'
import CampaignCard from './campaign-card/campaign-card'
import EmptyState from '@/features/dashboard/components/empty-state'

interface Props {
  campaigns: AvailableCampaign[]
}

const CampaignsGrid = ({campaigns}: Props) => {
  if (campaigns.length === 0) {
    return (
      <EmptyState 
        title='Be the first to create a campaign'
        description='There are no campaigns available yet. Create a campaign and start getting testers for your app'
        path='/campaigns/create'
      />
    )
  }
  return (
    <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {
        campaigns.map((item) => (
          <li key={item.id}>
            <Link href={`/campaigns/${item.id}`}>
              <CampaignCard campaign={item} />
            </Link>
          </li>
        ))
      }
    </ul>
  )
}

export default CampaignsGrid