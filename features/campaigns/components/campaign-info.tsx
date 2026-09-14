import { ParticipantStatus } from '@/generated/prisma/enums'
import Image from 'next/image'
import React from 'react'

const CampaignInfo = ({
  appIconUrl, 
  appName,
  progress,
  status,
}: {
  appIconUrl: string | null
  appName: string,
  status?: ParticipantStatus,
  progress?: {
    currentDay: number,
    totalDays: number,
  },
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
        : <span className='size-6 lg:size-8 bg-primary flex items-center justify-center rounded-full'>
          <p className="font-medium truncate max-w-45 lg:max-w-75">{appName[0]}</p>
        </span>
      }
      <span>
        <p className="font-medium truncate max-w-25 lg:max-w-75">{appName}</p>
        {progress && (
          status === "JOINED" &&
          <p className='text-xs text-muted-foreground'>Day {progress.currentDay} of {progress.totalDays}</p>
        )}
      </span>
    </div>
  )
}

export default CampaignInfo