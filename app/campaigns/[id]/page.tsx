import { getCampaignDetails } from '@/features/campaigns/actions/get'
import JoinCampaignForm from '@/features/campaigns/components/join-campaign-button'
import AppDescription from '@/features/campaigns/components/campaign-details/app-description'
import AppIcon from '@/features/campaigns/components/campaign-details/app-icon'
import HowToTest from '@/features/campaigns/components/campaign-details/how-to-test'
import { formatTimeAgo } from '@/features/campaigns/lib/helpers/formatTimeAgo'
import { ArrowLeft, Clock } from 'lucide-react'
import Link from 'next/link'
import CampaignJoinCard from '@/features/campaigns/components/campaign-details/campaign-join-card'
import { AlertDestructive } from '@/components/ui/alert-destructive'

const page = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const campaign = await getCampaignDetails(id)
  const data = campaign.data

  if (!campaign.success || !data) {
    return (
      <div className="flex flex-1 items-center justify-center px-6">
        <AlertDestructive
          title="Failed to load campaign"
          description={campaign.message}
        />
      </div>
    )
  }

  const datePosted = formatTimeAgo(data.createdAt)

  return (
    <div className='flex flex-1 flex-col gap-8 w-full max-w-6xl mx-auto py-16 relative'>
      <Link href={"/campaigns"} className='flex gap-2 items-center hover:text-primary transition-all cursor-pointer text-muted-foreground' replace>
        <ArrowLeft />
        Back to campaigns
      </Link>

      <div className="flex items-center gap-3">
        <AppIcon 
          appIconUrl={data.appIconUrl}
          appName={data.appName}
        />

        <div>
          <h1 className="text-foreground font-bold text-2xl">{data.appName}</h1>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <p className='text-sm'>{datePosted}</p>
          </div>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row gap-10 relative'>
        <div>
          <div className='mb-4 lg:mb-8 flex flex-col gap-10'>
            <AppDescription 
              description={data.description}
            />

            <HowToTest 
              testInstructions={data.testInstructions}
            />
          </div>

          <JoinCampaignForm 
            campaignId={id}
            hasJoined={data.hasJoined}
            className='lg:hidden'
          />
        </div>

        <CampaignJoinCard 
          campaignId={data.id}
          joined={data.testersJoined}
          needed={data.testersNeeded}
          hasJoined={data.hasJoined}
        />
      </div>
    </div>
  )
}

export default page