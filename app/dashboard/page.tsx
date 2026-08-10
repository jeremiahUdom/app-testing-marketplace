import JoinedCampaignsCard from "@/features/dashboard/components/joined-campaigns-card"
import MyCampaignsCard from "@/features/dashboard/components/my-campaigns-card"
import QuickActionsCard from "@/features/dashboard/components/quick-actions-card"
import RecentActivityCard from "@/features/dashboard/components/recent-activity-card"

const page = async () => {
  return (
    <div className="w-full flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr_1fr] px-6 pb-6">

      <div className="flex flex-col order-2 flex-1 lg:order-1 space-y-6">
        <MyCampaignsCard />
        <JoinedCampaignsCard />
      </div>

      <div className="flex flex-col order-1 flex-1 lg:order-2 space-y-6">
        <QuickActionsCard />
        <RecentActivityCard />
      </div>
    </div>
  )
}

export default page