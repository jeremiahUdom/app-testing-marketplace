import React from 'react'

const CampaignInfo = () => {
  return (
    <div className='flex flex-row items-center gap-2'>
        <span className='w-6 h-6 lg:w-8 lg:h-8 bg-amber-400 flex items-center justify-center rounded-full'>
          <p className='text-foreground'>s</p>
        </span>
      <p className='font-medium'>Scroll Budget</p>
    </div>
  )
}

export default CampaignInfo