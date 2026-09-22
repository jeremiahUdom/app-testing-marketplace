"use client"
import { approveParticipant } from '@/features/campaigns/actions/approveParticipant';
import { formatSubmittedAt } from '@/features/campaigns/lib/helpers/formatTimeAgo';
import { ParticipantStatus } from '@/generated/prisma/enums';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react'

const SubmissionItem = ({
  tester,
  campaignId,
  onApproved,
}: {
  tester: {
    id: string
    userId: string
    image: string | null
    username: string | null
    email: string
    status: ParticipantStatus
    completedAt: Date
    testDeadline: Date
  }
  campaignId: string
  onApproved: (participantId: string) => void
}) => {
  const [isReleasing, setIsReleasing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submittedAt = formatSubmittedAt(tester.completedAt)

  const handleApprove = async () => {
    setIsReleasing(true)
    setError(null)

    try {
      const result = await approveParticipant(tester.id, campaignId)

      if (!result.success) {
        setError(result.message)
        setIsReleasing(false)
        return
      }

      onApproved(tester.userId)
      setIsReleasing(false)
    } catch {
      setError("Something went wrong. Please try again.")
      setIsReleasing(false)
    }
  }

  return (
    <li className='w-full flex flex-col gap-2 items-start md:flex-row md:justify-between md:items-center'>
      <div className="flex items-start gap-2">
        <Image
          src={tester.image ?? "/images/default-user.png"}
          width={32}
          height={32}
          className="rounded-full bg-card-foreground shrink-0"
          alt="Picture of the tester"
        />

        <div className="min-w-0">
          <p className="text-sm text-foreground font-medium truncate">@{tester.username}</p>
          <p className="text-xs text-muted-foreground break-all">{submittedAt}</p>
          {error && (
            <p className="text-xs text-destructive mt-1">
              {error}
            </p>
          )}
        </div>
      </div>
      
      <button
        type="button"
        onClick={handleApprove}
        disabled={isReleasing}
        className='self-end md:self-auto disabled:opacity-50 disabled:cursor-not-allowed'
      >
        <p className='text-primary font-semibold hover:text-primary/80 transition-colors'>
          {isReleasing ? <Loader2 className='h-6 w-6 animate-spin' /> : "Release credits"}
        </p>
      </button>

    </li>
  )
}

export default SubmissionItem