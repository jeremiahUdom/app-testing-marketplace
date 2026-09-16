import { AlertDestructive } from '@/components/ui/alert-destructive'
import { getJoinedCampaignDetails } from '@/features/campaigns/actions/get'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import CampaignHeader from '@/features/campaigns/components/campaign-details/campaign-header'
import TestingProgress from '@/features/campaigns/components/campaign-details/testing-progress'
import Tasks from '@/features/campaigns/components/campaign-details/tasks'
import Feedbacks from '@/features/campaigns/components/campaign-details/feedbacks'
import LeaveCampaign from '@/features/campaigns/components/campaign-details/leave-campaign'
import TestingStatus from '@/features/campaigns/components/campaign-details/testing-status'

const page = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  
  const session = await auth()
  
  if (!session?.user?.id) {
    redirect(`/auth?callbackUrl=/dashboard/campaigns/joined/${id}`)
  }
  
  const fullCampaignDetails = await getJoinedCampaignDetails(id, session.user.id)
  
  if (!fullCampaignDetails.success || !fullCampaignDetails.data) {
    return (
      <div className="flex flex-1 justify-end items-start px-6">
        <AlertDestructive
          title="Failed to load campaign"
          description={fullCampaignDetails.message}
        />
      </div>
    )
  }

  const data = fullCampaignDetails.data
  const participant = data.participant

  const canUpdateTasks = ["JOINED", "REJECTED"].includes(participant.status)
  const canLeaveCampaign = ["JOINED", "REJECTED"].includes(participant.status)
  const canSubmitFeedback = participant.status !== "WITHDRAWN"

  const now = new Date()
  const isEligibleForCompletion =
    participant.status === 'REJECTED' ||
    (participant.status === 'JOINED' && now >= participant.testDeadline)

  const remainingDays = Math.max(
    0,
    Math.ceil(
      (participant.testDeadline.getTime() - now.getTime()) /
        (1000 * 60 * 60 * 24)
    )
  )

  return (
    <div className="w-full flex flex-1 flex-col gap-6 px-6 pb-6">
      <CampaignHeader 
        appName={data.appName}
        appIconUrl={data.appIconUrl}
        creatorUsername={data.creator.username}
        googlePlayTestLink={data.googlePlayTestLink}
      />

      {participant.status !== "WITHDRAWN" && (
        <TestingProgress 
          joinedAt={participant.joinedAt}
          testDeadline={participant.testDeadline}
        />
      )}

      <Tasks 
        tasks={data.tasks}
        campaignId={id}
        canUpdateTasks={canUpdateTasks}
      />
      
      <Feedbacks 
        userProfilePictureUrl={
          session.user.image ?? "/image/default-user.png"
        }
        myFeedbacks={data.myFeedbacks}
        campaignId={id}
        canSubmitFeedback={canSubmitFeedback}
      />

      <TestingStatus
        campaignId={id}
        participant={participant}
        isEligibleForCompletion={isEligibleForCompletion}
        remainingDays={remainingDays}
      />

      {canLeaveCampaign && <LeaveCampaign campaignId={id} />}
    </div>
  )
}

export default page