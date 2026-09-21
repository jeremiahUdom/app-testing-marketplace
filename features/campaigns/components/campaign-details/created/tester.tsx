import { ParticipantStatus } from '@/generated/prisma/enums'
import React from 'react'
import { formatCampaignDate } from '@/features/campaigns/lib/helpers/formatTimeAgo'
import { TableRow, TableCell } from '@/components/ui/table'
import Image from 'next/image'
import { participantStatusLabels, participantStatusStyles } from '@/features/campaigns/lib/constants/constants'


const Tester = ({
  tester,
}: {
  tester: {
    status: ParticipantStatus,
    joinedAt: Date, 
    testDeadline: Date,
    image: string | null,
    username: string | null,
    email: string,
    userId: string,
  }
}) => {
  const dateJoined = formatCampaignDate(tester.joinedAt)
  const deadline = formatCampaignDate(tester.testDeadline)

  return (
    <TableRow className='border-b-0'>
      <TableCell className="w-48 min-w-48 max-w-48 whitespace-normal md:w-96 md:min-w-96 md:max-w-96">
        <div className="flex items-start gap-3">
          <Image
            src={tester.image ?? "/images/default-user.png"}
            width={32}
            height={32}
            className="rounded-full bg-card-foreground shrink-0"
            alt="Picture of the tester"
          />

          <div className="min-w-0">
            <p className="text-sm text-foreground font-medium truncate">@{tester.username}</p>
            <p className="text-xs text-muted-foreground break-all">{tester.email}</p>
          </div>
        </div>
      </TableCell>

      <TableCell>{dateJoined}</TableCell>
      <TableCell>{deadline}</TableCell>
      <TableCell>
        <span
          className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${participantStatusStyles[tester.status]}`}
        >
          {participantStatusLabels[tester.status]}
        </span>
      </TableCell>
    </TableRow>
  )
}

export default Tester