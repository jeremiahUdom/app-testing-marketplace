// import { auth } from '@/auth'
// import ErrorStack from '@/components/ui/error-stack'
// import { getCreditsHistory } from '@/features/credits/actions/getCreditsHistory'
// import { getUserCreditBalance } from '@/features/credits/actions/getUserCreditBalance'
// import BalanceCard from '@/features/credits/components/balance-card'
// import CreditsHistory from '@/features/credits/components/credits-history'
// import { redirect } from 'next/navigation'
// import React from 'react'

// const page = async () => {
//   const session = await auth()

//   if (!session?.user?.id){
//     redirect("/auth")
//   }

//   const userId = session.user.id

//   const [userCredits, creditsHistory] = await Promise.all([
//     getUserCreditBalance(userId),
//     getCreditsHistory(userId),
//   ])

//   return (
//     <div className="w-full flex flex-1 flex-col gap-6 px-6 pb-6 relative">
//       <ErrorStack
//         errors={[
//           ...(!userCredits.success
//             ? [{
//                 id: "credit-balance",
//                 title: "Failed to load your credit balance",
//                 message: userCredits.message,
//               }]
//             : []),

//           ...(!creditsHistory.success
//             ? [{
//                 id: "credits-history",
//                 title: "Failed to load your credits history",
//                 message: creditsHistory.message,
//               }]
//             : []),
//         ]}
//       />
//       <BalanceCard 
//         balance={userCredits.data}
//       />
//       <CreditsHistory 
//         data={creditsHistory.data}
//       />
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