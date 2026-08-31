import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import EmptyState from '@/features/dashboard/components/empty-state'
import { CreditTransaction } from '@/generated/prisma/client'
import React from 'react'
import CreditsHistoryItems from "./credits-history-items"

const CreditsHistoryTable = ({
  data
}:{
  data: CreditTransaction[]
}) => {
  if (data.length === 0) {
    return (
      <div className="flex-1 py-4 lg:py-0 flex item-center">
        <EmptyState
          title="No transactions yet"
          description="You haven't made any credit transactions. Buy credits or complete a test to see your history here."
          path="/credits/buy"
          action="Buy Credits"
        />
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Transaction</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="text-right">Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <CreditsHistoryItems 
          data={data}
        />
      </TableBody>
    </Table>
  )
}

export default CreditsHistoryTable