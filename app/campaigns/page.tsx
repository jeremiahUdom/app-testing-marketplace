import { AlertDestructive } from '@/components/ui/alert-destructive'
import { getAvailableCampaigns } from '@/features/campaigns/actions/get'
import CampaignsGrid from '@/features/campaigns/components/campaigns-grid'
import React from 'react'

const page = async () => {
  const campaigns = await getAvailableCampaigns()

  return (
    <div className='flex flex-1 flex-col gap-8 w-full max-w-6xl mx-auto py-16 relative'>
      {
        !campaigns.success &&
        <div className='absolute top-16 right-4 z-50 w-87.5'>
          <AlertDestructive
            title="Failed to load campaigns"
            description={campaigns.message}
          />
        </div>
      }
      
      <div>
        <p className='text-xs text-primary uppercase mb-4'>- OPEN CAMPAIGNS</p>
        <h1 className='text-foreground font-bold text-2xl'>Browse. Join. Earn credits.</h1>
        <p className='text-muted-foreground text-sm'>Browse open closed-testing campaigns and earn credits</p>
      </div>
      <CampaignsGrid campaigns={campaigns.data} />
    </div>
  )
}

export default page