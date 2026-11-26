import { auth } from '@/auth'
import { AlertDestructive } from '@/components/ui/alert-destructive'
import { getCreatedCampaignDetails } from '@/features/campaigns/actions'
import {
  Tabs,
  TabsContent,
  TabsList,
} from "@/components/ui/tabs"
import CreatedCampaignHeader from '@/features/campaigns/components/campaign-details/created/created-campaign-header'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'
import { createdCampaignTabs } from '@/features/campaigns/lib/constants/constants'
import { CreatedCampaignTab } from '@/features/campaigns/components/campaign-details/created/created-campaign-tab-item'
import CampaignOverview from '@/features/campaigns/components/campaign-details/created/campaign-overview'
import TestersTable from '@/features/campaigns/components/campaign-details/created/testers-table'
import Submissions from '@/features/campaigns/components/campaign-details/created/submissions'

const page = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const {id} = await params

  const session = await auth()
  
  if (!session?.user?.id) {
    redirect(`/auth?callbackUrl=/dashboard/campaigns/created/${id}`)
  }

  const res = await getCreatedCampaignDetails(id, session.user.id)
  
  if (!res.success || !res.data) {
    return (
      <div className="flex flex-1 justify-end items-start px-6">
        <AlertDestructive
          title="Failed to load campaign"
          description={res.message}
        />
      </div>
    )
  }

  const data = res.data

  const completedTesters = data.participants.filter(
    (item): item is typeof item & { completedAt: Date } =>
      item.status === "SUBMITTED" && item.completedAt !== null
  )

  const tabCounts = {
    testers: data.testersJoined,
    submissions: completedTesters.length,
  }

  return (
    <div className="w-full min-w-0 h-full flex flex-1 flex-col min-h-0 overflow-hidden gap-6 px-6 pt-6">
      <div className="shrink-0">
        <Link 
          href="https://ago-specials-fall-trying.trycloudflare.com/dashboard/campaigns?tab=created&filter=all"
          className='text-muted-foreground text-sm hover:text-foreground transition-colors flex items-center gap-2'
        >
          <ArrowLeft className="size-4" />
          My Campaigns
        </Link>
      </div>
      
      <div className="shrink-0">
        <CreatedCampaignHeader 
          appName={data.appName}
          appIconUrl={data.appIconUrl}
          googlePlayTestLink={data.googlePlayTestLink}
          testersNeeded={data.testersNeeded}
          testersJoined={data.testersJoined}
          testDuration={data.testingPeriod}
        />
      </div>

      <Tabs className="min-w-0 w-full flex flex-1 flex-col min-h-0 overflow-hidden">
        <TabsList 
          variant="line" 
          className="shrink-0 mb-2 w-full justify-start overflow-x-auto overflow-y-hidden scrollbar-none [&::-webkit-scrollbar]:hidden md:w-fit"
        >
          {createdCampaignTabs.map((tab) => (
            <CreatedCampaignTab 
              key={tab.value} 
              tab={tab} 
              count={tabCounts[tab.value as keyof typeof tabCounts]} 
            />
          ))}
        </TabsList>

        <div className="flex min-h-0 flex-1 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
          <TabsContent value="overview">
            <CampaignOverview 
              appDescription={data.description}
              tasks={data.tasks}
              creditsRemaining={data.creditsRemaining}
              creditsDeposited={data.creditsDeposited}
            />
          </TabsContent>

          <TabsContent value="testers" className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6 mb-4">
            <TestersTable 
              testers={data.participants}
            />
          </TabsContent>

          <TabsContent value="submissions" className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6 mb-4">
            <Submissions 
              testers={completedTesters}
              campaignId={id}
            />
          </TabsContent>

          <TabsContent value="feedbacks">
            <p>fov</p>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}

export default page