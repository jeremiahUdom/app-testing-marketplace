import { CreditTransaction } from '@/generated/prisma/client'
import React from 'react'
import CreditsHistoryTable from './credits-history-table'

const CreditsHistory = ({
  data,
}:{
  data: CreditTransaction[]
}) => {
  return (
    <div>
      <h3 className='text-foreground font-bold text-lg lg:text-2xl mb-4 lg:mb-8'>History</h3>

      <CreditsHistoryTable 
        data={data}
      />
    </div>
  )
}

export default CreditsHistory