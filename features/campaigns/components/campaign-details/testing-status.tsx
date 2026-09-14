"use client"

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ParticipantStatus } from '@/generated/prisma/enums'
import { completeCampaignTesting } from '@/features/campaigns/actions/participant'
import { getTestingStatusContent } from '@/features/campaigns/lib/helpers/getTestingStatusContent'
import { Loader2, Send } from 'lucide-react'
import { useState } from 'react'

const TestingStatus = ({
  campaignId,
  participant,
  isEligibleForCompletion,
  remainingDays,
}: {
  campaignId: string
  participant: {
    status: ParticipantStatus
    testDeadline: Date
    rejectionReason: string | null
    creditsAwarded: number
  }
  isEligibleForCompletion: boolean
  remainingDays: number
}) => {
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState("")

  const statusContent = getTestingStatusContent({
    status: participant.status,
    rejectionReason: participant.rejectionReason,
    isEligibleForCompletion,
    remainingDays,
    creditsAwarded: participant.creditsAwarded,
  })

  const StatusIcon = statusContent.icon

  const handleComplete = async () => {
    setError("")
    setIsPending(true)

    try {
      const result = await completeCampaignTesting(campaignId)

      if (!result.success) {
        setError(result.message)
      }

      setIsPending(false)
    } catch (error) {
      console.error("Failed to submit campaign completion:", error)
      setError("We couldn't submit your completion. Please try again.")
      setIsPending(false)
    }
  }


  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Testing Status</h3>
        <p className="text-sm text-muted-foreground">
          Track your campaign completion and developer review status.
        </p>
      </div>

      <Alert variant={statusContent.variant}>
        <StatusIcon />
        <AlertTitle>{statusContent.title}</AlertTitle>
        <AlertDescription>{statusContent.description}</AlertDescription>
      </Alert>

      {statusContent.canSubmit && (
        <Button type="button" onClick={handleComplete} disabled={isPending} className="self-start">
          {isPending ? <Loader2 className="animate-spin" /> : <Send />}
          Mark as complete
        </Button>
      )}

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

export default TestingStatus
