import { TableCell, TableRow } from '@/components/ui/table'
import { formatTimeAgo } from '@/features/campaigns/lib/helpers/formatTimeAgo'
import { CreditTransaction } from '@/generated/prisma/client'
import React from 'react'

const CreditsHistoryItem = ({
  item
}:{
  item: CreditTransaction
}) => {
  const date = formatTimeAgo(item.createdAt)
  return (
    <TableRow>
      <TableCell>
        {item.description}
      </TableCell>
      
      <TableCell className={item.amount > 0 ? "text-success": "text-destructive"}>
        {item.amount > 0 ? "+" : ""}
        {item.amount} cr
      </TableCell>
      
      <TableCell className="text-right text-sm text-muted-foreground">
        {date}
      </TableCell>
    </TableRow>
  )
}

export default CreditsHistoryItem