import React from 'react'
import AppIcon from '../app-icon'
import { Clock, ExternalLink, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const CreatedCampaignHeader = ({
  appName,
  appIconUrl,
  googlePlayTestLink,
  testersNeeded,
  testersJoined,
  testDuration,
}: {
  appName: string
  appIconUrl: string | null
  googlePlayTestLink: string
  testersNeeded: number
  testersJoined: number
  testDuration: number
}) => {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-0 lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <AppIcon
          appIconUrl={appIconUrl}
          appName={appName}
        />
        
        <div>
          <h1 className="text-foreground font-bold text-lg">
            {appName}
          </h1>
          
          <div className='flex flex-col gap-2 lg:flex-row lg:gap-6 lg:item-center'>
            <div className='flex gap-2 items-center text-muted-foreground'>
              <Users className='size-4' />
              <p className='text-xs lg:text-sm'>{testersJoined}/{testersNeeded} testers joined</p>
            </div>

            <div className='flex gap-2 items-center text-muted-foreground'>
              <Clock className='size-4' />
              <p className='text-xs lg:text-sm'>{testDuration} Days</p>
            </div>
          </div>
        </div>
      </div>
      <Button
        nativeButton={false}
        render={
          <Link
            href={googlePlayTestLink}
            target="_blank"
            rel="noopener noreferrer"
          />
        }
      >
        <ExternalLink className="w-4 h-4" />
        Open in Google Play
      </Button>
    </div>
  )
}

export default CreatedCampaignHeader