import React from 'react'
import { CreatedCampaign } from '../types/campaign'
import CreatedCampaignItem from './created-campaign-item'

const CreatedCampaignItems = ({
  campaigns,
}:{
  campaigns: CreatedCampaign[]
}) => {
  return (
    <>
      {
        campaigns.map((item) => (
          <CreatedCampaignItem 
            key={item.id}
            item={item}
          />
        ))
      }
    </>
  )
}

export default CreatedCampaignItems