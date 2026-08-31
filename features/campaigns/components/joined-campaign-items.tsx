import React from 'react'
import { JoinedCampaign } from '../types/campaign'
import JoinedCampaignItem from './joined-campaign-item'

const JoinedCampaignItems = ({
  campaigns,
}:{
  campaigns: JoinedCampaign[]
}) => {
  return (
    <>
      {
        campaigns.map((item) => {
          return (
            <JoinedCampaignItem
              key={item.id} 
              item={item}
            />
          )
        })
      }
    </>
  )
}

export default JoinedCampaignItems