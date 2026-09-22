"use client"

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { leaveCampaign } from '@/features/campaigns/actions/leaveCampaign'
import { AlertTriangle, Loader2 } from 'lucide-react'
import { useState } from 'react'

const LeaveCampaign = ({ campaignId }: { campaignId: string }) => {
  const [isConfirming, setIsConfirming] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState('')

  const handleLeave = async () => {
    setError('')
    setIsPending(true)

    try {
      const result = await leaveCampaign(campaignId)

      if (!result.success) {
        setError(result.message)
      }

      setIsPending(false)
    } catch (error) {
      console.error('Failed to leave campaign:', error)
      setError("We couldn't leave this campaign. Please try again.")
      setIsPending(false)
    }
  }

  if (isConfirming) {
    return (
      <Alert variant="destructive">
        <AlertTriangle />
        <AlertTitle>Leave this campaign?</AlertTitle>
        <AlertDescription>
          Leaving stops your participation and makes your current testing progress inactive. You can join again later, but rejoining starts a new participation cycle and resets your task progress.
        </AlertDescription>
        <div className="col-start-2 mt-3 flex gap-2">
          <Button type="button" variant="outline" onClick={() => setIsConfirming(false)} disabled={isPending}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={handleLeave} disabled={isPending} className={"self-end"}>
            {isPending && <Loader2 className="animate-spin" />}
            Leave campaign
          </Button>
        </div>
        {error && <p className="col-start-2 mt-2 text-sm text-destructive">{error}</p>}
      </Alert>
    )
  }

  return (
    <Button type="button" variant="destructive" onClick={() => setIsConfirming(true)} className="self-end">
      Leave campaign
    </Button>
  )
}

export default LeaveCampaign
