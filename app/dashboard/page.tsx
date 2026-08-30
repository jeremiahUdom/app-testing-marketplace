import { auth } from "@/auth"
import { AlertDestructive } from "@/components/ui/alert-destructive"
import { getCreatedCampaigns, getJoinedCampaigns, getUserActivities } from "@/features/campaigns/actions/get"
import ErrorStack from "@/features/dashboard/components/error-stack"
import JoinedCampaignsCard from "@/features/dashboard/components/joined-campaigns-card"
import MyCampaignsCard from "@/features/dashboard/components/my-campaigns-card"
import QuickActionsCard from "@/features/dashboard/components/quick-actions-card"
import RecentActivityCard from "@/features/dashboard/components/recent-activity-card"
import { redirect } from "next/navigation"

const page = async () => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth")
  }

  const userId = session.user.id

  const [
    myCampaigns,
    joinedCampaigns,
    recentActivities,
  ] = await Promise.all([
    getCreatedCampaigns("active", userId),
    getJoinedCampaigns("active", userId),
    getUserActivities(userId),
  ])

  return (
    <div className="w-full flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr_1fr] px-6 pb-6 relative">
      {/* Error stack */}
      <ErrorStack
        errors={[
          ...(!myCampaigns.success
            ? [{
                id: "my-campaigns",
                title: "Failed to load your campaigns",
                message: myCampaigns.message,
              }]
            : []),

          ...(!joinedCampaigns.success
            ? [{
                id: "joined-campaigns",
                title: "Failed to load joined campaigns",
                message: joinedCampaigns.message,
              }]
            : []),

          ...(!recentActivities.success
            ? [{
                id: "recent-activities",
                title: "Failed to load recent activity",
                message: recentActivities.message,
              }]
            : []),
        ]}
      />

      <div className="flex flex-col order-2 flex-1 lg:order-1 space-y-6 min-w-0">
        <MyCampaignsCard 
          myCampaigns={myCampaigns.data}
        />
        <JoinedCampaignsCard 
          joinedCampaigns={joinedCampaigns.data}
        />
      </div>

      <div className="flex flex-col order-1 flex-1 lg:order-2 space-y-6 min-w-0">
        <QuickActionsCard />
        <RecentActivityCard 
          recentActivities={recentActivities.data}
        />
      </div>
    </div>
  )
}

export default page