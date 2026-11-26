// import { auth } from "@/auth"
// import ErrorStack from "@/components/ui/error-stack"
// import JoinedCampaignsCard from "@/features/dashboard/components/joined-campaigns-card"
// import MyCampaignsCard from "@/features/dashboard/components/my-campaigns-card"
// import QuickActionsCard from "@/features/dashboard/components/quick-actions-card"
// import RecentActivityCard from "@/features/dashboard/components/recent-activity-card"
// import { redirect } from "next/navigation"
// import { getMyCreatedCampaigns, getJoinedCampaigns, getUserActivities } from "@/features/campaigns/actions"

// const page = async () => {
//   const session = await auth()

//   if (!session?.user?.id) {
//     redirect(`/auth?callbackUrl=/dashboard`)
//   }

//   const userId = session.user.id

//   const [
//     myCampaigns,
//     joinedCampaigns,
//     recentActivities,
//   ] = await Promise.all([
//     getMyCreatedCampaigns("active", userId),
//     getJoinedCampaigns("active", userId),
//     getUserActivities(userId),
//   ])

//   return (
//     <div className="w-full flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr_1fr] px-6 pb-6 relative">
//       <ErrorStack
//         errors={[
//           ...(!myCampaigns.success
//             ? [{
//                 id: "my-campaigns",
//                 title: "Failed to load your campaigns",
//                 message: myCampaigns.message,
//               }]
//             : []),

//           ...(!joinedCampaigns.success
//             ? [{
//                 id: "joined-campaigns",
//                 title: "Failed to load joined campaigns",
//                 message: joinedCampaigns.message,
//               }]
//             : []),

//           ...(!recentActivities.success
//             ? [{
//                 id: "recent-activities",
//                 title: "Failed to load recent activity",
//                 message: recentActivities.message,
//               }]
//             : []),
//         ]}
//       />

//       <div className="flex flex-col order-2 flex-1 lg:order-1 space-y-6 min-w-0">
//         <MyCampaignsCard 
//           myCampaigns={myCampaigns.data}
//         />
//         <JoinedCampaignsCard 
//           joinedCampaigns={joinedCampaigns.data}
//         />
//       </div>

//       <div className="flex flex-col order-1 flex-1 lg:order-2 space-y-6 min-w-0">
//         <QuickActionsCard />
//         <RecentActivityCard 
//           recentActivities={recentActivities.data}
//         />
//       </div>
//     </div>
//   )
// }

// export default page

import React from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

const page = async () => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome, {user.email}
      </p>
    </main>
  );
}

export default page