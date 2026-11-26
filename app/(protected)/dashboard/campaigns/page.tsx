// import { auth } from "@/auth"
// import { TabsContent } from "@/components/ui/tabs"
// import CampaignTabs from "@/features/campaigns/components/campaign-tabs"
// import CreatedCampaignTableSkeleton from "@/features/campaigns/components/created-campaign-table-skeleton"
// import CreatedCampaigns from "@/features/campaigns/components/created-campaigns"
// import JoinedCampaigns from "@/features/campaigns/components/joined-campaigns"
// import JoinedCampaignTableSkeleton from "@/features/campaigns/components/joined-campaigns-skeleton"
// import { isFilter } from "@/features/campaigns/lib/helpers/isFilter"
// import { redirect } from "next/navigation"
// import { Suspense } from "react"

// const page = async ({
//   searchParams,
// }: {
//   searchParams: Promise<{
//     tab?: string,
//     filter?: string
//   }>
// }) => {
//   const session = await auth()

//   if (!session?.user?.id){
//     redirect("/auth")
//   }

//   const userId = session.user.id

//   const { tab: rawTab, filter: rawFilter } = await searchParams

//   const tab = rawTab === "created" ? "created" : "joined"
  
//   const filter = isFilter(rawFilter)
//     ? rawFilter
//     : "active"

//   return (
//     <div className='w-full min-h-0 flex flex-1 flex-col gap-6 px-6 pb-6'>
//       <div>
//         <h1 className='text-foreground font-bold text-2xl'>My Campaigns</h1>
//         <p className='text-muted-foreground text-sm'>Campaigns you created and joined</p>
//       </div>

//       <CampaignTabs defaultTab={tab} currentTab={tab}>
//         <TabsContent value="created" className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6">
//           <Suspense key={filter} fallback={<CreatedCampaignTableSkeleton />}>
//             <CreatedCampaigns 
//               filter={filter} 
//               userId={userId}
//             />
//           </Suspense>
//         </TabsContent>

//         <TabsContent value="joined" className="flex-1 min-h-0 bg-card rounded-lg p-4 lg:p-6">
//           <Suspense key={filter} fallback={<JoinedCampaignTableSkeleton />}>
//             <JoinedCampaigns
//               filter={filter} 
//               userId={userId}
//             />
//           </Suspense>
//         </TabsContent>
//       </CampaignTabs>
//     </div>
//   )
// }

// export default page

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page