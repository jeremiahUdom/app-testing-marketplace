import { CreditTransaction } from '@/generated/prisma/client'
import React from 'react'
import CreditsHistoryItem from "./credits-history-item"

const CreditsHistoryItems = ({
  data
}:{
  data: CreditTransaction[]
}) => {
  return (
    <>        
      {data.map((transaction) => (
        <CreditsHistoryItem 
          key={transaction.id}
          item={transaction}
        />
      ))}
    </>
  )
}

export default CreditsHistoryItems