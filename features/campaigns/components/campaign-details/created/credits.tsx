import { REWARD_PER_TESTER } from '@/features/campaigns/lib/constants/constants'
import React from 'react'

const Credits = ({
  creditsDeposited,
  creditsRemaining,
}:{
  creditsDeposited: number,
  creditsRemaining: number,
}) => {
  return (
    <div className='bg-card p-4 rounded-md border border-border'>
      <h2 className="font-semibold text-foreground text-base mb-2">Credits</h2>

      <div className='flex flex-col gap-2'>
        <div className='flex justify-between items-center'>
          <div>
            <p className='text-sm text-muted-foreground'>Allocated</p>
          </div>
          <p>{creditsDeposited} cr</p>
        </div>

        <div className='flex justify-between items-center'>
          <div>
            <p className='text-sm text-muted-foreground'>Awarded</p>
          </div>
          <p>{creditsDeposited - creditsRemaining} cr</p>
        </div>
        
        <div className='flex justify-between items-center'>
          <p className='text-sm text-muted-foreground'>Remaining</p>
          <p>{creditsRemaining} cr</p>
        </div>

        <div className='flex justify-between items-center'>
          <p className='text-sm text-muted-foreground'>Reward/tester</p>
          <p>{REWARD_PER_TESTER} cr</p>
        </div>
      </div>
    </div>
  )
}

export default Credits