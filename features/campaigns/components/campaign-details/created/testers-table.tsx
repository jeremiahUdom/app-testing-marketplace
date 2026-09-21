import React from 'react'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ParticipantStatus } from '@/generated/prisma/enums'
import Tester from './tester'

const TestersTable = ({
  testers,
}: {
  testers: {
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
        <TableRow className="shrink-0 mb-2 w-full justify-start overflow-x-auto overflow-y-hidden scrollbar-none [&::-webkit-scrollbar]:hidden md:w-fit">
          <TableHead className='pr-10'>Tester</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead>Deadline</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {
          testers.map((item) => (
            <Tester 
              key={item.userId}
              tester={item}
            />
          ))
        }
      </TableBody>
    </Table>
  )
}

export default TestersTable