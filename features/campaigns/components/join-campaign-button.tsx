"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'
import React, { useActionState } from 'react'
import { joinCampaign } from '../actions/post'
import { JoinCampaignResponse } from '../types/campaign'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { AlertDestructive } from '@/components/ui/alert-destructive'

const initialState: JoinCampaignResponse = {
  success: false,
  message: "",
  error: null,
}

const JoinCampaignButton = ({
  campaignId,
  className,
  hasJoined = false,
}: {
  campaignId: string,
  className?: string,
  hasJoined?: boolean,
}) => {
  // TODO: use usestate here for the pending state and error, you do not need action state
  const [state, formAction, pending] = useActionState(joinCampaign, initialState)

  if (hasJoined) {
    return (
      <Button 
        className={className}
      >
        <Link href={`/campaigns/${campaignId}/participation`}>
          Go to Participation
        </Link>
      </Button>
    )
  }

  return (
    <div>
      {!state.success && state.message && (
        <div className="mb-4">
          <AlertDestructive
            title="Unable to join campaign"
            description={state.message}
          />
        </div>
      )}

      <form action={formAction}>
        <Input type="hidden" value={campaignId} name='campaignId' id='campaignId' />

        <Button type="submit" className={cn(className)}>
          {pending ? <Loader2 className='h-6 w-6 animate-spin' /> : "Join Campaign"}
        </Button>
      </form>
    </div>
  )
}

export default JoinCampaignButton
