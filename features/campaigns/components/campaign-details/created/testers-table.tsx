import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ParticipantStatus } from '@/generated/prisma/enums'
import { formatDatePosted } from '@/features/campaigns/lib/helpers/formatTimeAgo'

const TestersTable = ({
  testers,
}: {
  testers:{
    status: ParticipantStatus,
    joinedAt: Date, 
    testDeadline: Date,
    image: string | null,
    username: string | null,
    email: string,
    userId: string,
  }[]
}) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Tester</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead>Deadline</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right"></TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
      </TableBody>
    </Table>
  )
}

export default TestersTable