import { auth } from '@/auth'
import { AlertDestructive } from '@/components/ui/alert-destructive'
import { getCreatedCampaign } from '@/features/campaigns/actions/campaign'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import CreatedCampaignHeader from '@/features/campaigns/components/campaign-details/created/created-campaign-header'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'
import { Badge } from '@/components/ui/badge'
import { createdCampaignTabs } from '@/features/campaigns/lib/constants/constants'
import { CreatedCampaignTab } from '@/features/campaigns/components/campaign-details/created/created-campaign-tab-item'
import CampaignOverview from '@/features/campaigns/components/campaign-details/created/campaign-overview'
import TestersTable from '@/features/campaigns/components/campaign-details/created/testers-table'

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

  const res = await getCreatedCampaign(id, session.user.id)
  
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

  return (
    <div className="w-full min-w-0 flex flex-1 flex-col gap-6 px-6 pb-6">
      <div>
        <Link 
          href="https://ago-specials-fall-trying.trycloudflare.com/dashboard/campaigns?tab=created&filter=all"
          className='text-muted-foreground text-sm hover:text-foreground transition-colors flex items-center gap-2'
        >
          <ArrowLeft className="size-4" />
          My Campaigns
        </Link>
      </div>
      
      <CreatedCampaignHeader 
        appName={data.appName}
        appIconUrl={data.appIconUrl}
        googlePlayTestLink={data.googlePlayTestLink}
        testersNeeded={data.testersNeeded}
        testersJoined={data.testersJoined}
        testDuration={data.testingPeriod}
      />

      <Tabs className="min-w-0 w-full">
        <TabsList className="w-full max-w-full justify-start gap-2 overflow-x-auto rounded-xl lg:overflow-hidden mb-4 lg:mb-8">
          {createdCampaignTabs.map((tab) => (
            <CreatedCampaignTab key={tab.value} tab={tab} />
          ))}
        </TabsList>

        <TabsContent value="overview">
          <CampaignOverview 
            appDescription={data.description}
            tasks={data.tasks}
            creditsRemaining={data.creditsRemaining}
            creditsDeposited={data.creditsDeposited}
          />
        </TabsContent>
        <TabsContent value="testers">
          <TestersTable 
            testers={data.participants}
          />
        </TabsContent>
        <TabsContent value="submissions">
          <p>sov</p>
        </TabsContent>
        <TabsContent value="feedbacks">
          <p>fov</p>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default page