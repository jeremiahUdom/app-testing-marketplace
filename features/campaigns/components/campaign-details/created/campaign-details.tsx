import React from 'react'

const CampaignDetails = ({
  appDescription,
}: {
  appDescription: string,
}) => {
  return (
    <div className='bg-card p-4 rounded-md border border-border'>
      <h2 className="font-semibold text-foreground text-base mb-2">App Description</h2>

      <p className='text-foreground/80 leading-relaxed'>{appDescription}</p>
    </div>
  )
}

export default CampaignDetails