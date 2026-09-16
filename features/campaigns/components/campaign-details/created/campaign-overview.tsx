import React from 'react'
import CampaignDetails from './campaign-details'
import Tasks from './tasks'
import Credits from './credits'
import { CampaignTask } from '@/generated/prisma/client'

const CampaignOverview = ({
  appDescription,
  tasks,
  creditsRemaining,
  creditsDeposited,
}: {
  appDescription: string,
  tasks: Omit<CampaignTask, "updatedAt" | "createdAt">[],
  creditsRemaining: number,
  creditsDeposited: number,
}) => {
  return (
    <div className="w-full flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr_1fr] pb-6 relative">
      <div className='flex flex-col flex-1 space-y-6 min-w-0'>
        <CampaignDetails
          appDescription={appDescription}
        />
        <Tasks
          tasks={tasks}
        />
      </div>

      <div className="flex flex-col flex-1 space-y-6 min-w-0">
        <Credits 
          creditsDeposited={creditsDeposited}
          creditsRemaining={creditsRemaining}
        />
      </div>
    </div>
  )
}

export default CampaignOverview