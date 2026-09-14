import React from 'react'
import CampaignReward from './campaign-reward'
import TesterProgress from './tester-progress'
import JoinCampaignButton from '../join-campaign-button'

const CampaignJoinCard = ({
  campaignId,
  joined,
  needed,
  hasJoined,
}:{
  campaignId: string,
  joined: number,
  needed: number,
  hasJoined: boolean,
}) => {
  return (
    <div className='order-first flex-1 lg:order-0 flex flex-col lg:sticky lg:top-16 lg:self-start lg:overflow-y-auto'>
      <div className='flex flex-col gap-6 w-full p-4 bg-card rounded-lg border border-border'>
        <CampaignReward />

        <TesterProgress 
          testersJoined={joined}
          testersNeeded={needed}
        />

        <JoinCampaignButton
          campaignId={campaignId}
          className='w-full'
          hasJoined={hasJoined}
        />
      </div>
    </div>
  )
}

export default CampaignJoinCard
