import Image from 'next/image'
import React from 'react'

const CampaignInfo = ({
  appIconUrl, 
  appName,
  developer,
}: {
  appIconUrl: string | null
  appName: string,
  developer?: string | null
}) => {
  return (
    <div className='flex flex-row items-center gap-2'>
      {
        appIconUrl
        ? <Image 
            src={appIconUrl}
            alt='App icon'
            width={40}
            height={40}
            className='size-6 lg:size-8 rounded-full'
        />
        : <span className='size-6 lg:size-8 bg-amber-400 flex items-center justify-center rounded-full'>
          <p className='text-foreground'>{appName[0]}</p>
        </span>
      }
      <span>
        <p className='font-medium'>{appName}</p>
        {developer && <p className='text-xs text-muted-foreground'>by @{developer}</p>}
      </span>
    </div>
  )
}

export default CampaignInfo