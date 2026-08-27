import React from 'react'
import { REWARD_PER_TESTER } from '../../lib/constants/constants'

const CampaignReward = () => {
  return (
    <div>
      <p className="text-2xl font-bold text-primary">
        +{REWARD_PER_TESTER} credits
      </p>
      <p className='text-sm text-muted-foreground'>per completed test</p>
    </div>
  )
}

export default CampaignReward