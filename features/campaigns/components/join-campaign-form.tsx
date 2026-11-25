"use client"

import { useActionState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { joinCampaign } from "@/features/campaigns/actions/join-campaign"
import { useRouter } from "next/navigation"
import type { JoinCampaignState } from "../types/join-campaign-state"

type JoinCampaignFormProps = {
  campaignId: string
}

const initialState: JoinCampaignState = {
  success: false,
  message: "",
}

const JoinCampaignForm = ({
  campaignId,
}: JoinCampaignFormProps) => {
  const router = useRouter()
  const action = joinCampaign.bind(null, campaignId)

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  )

  useEffect(() => {
    if (state.success && !state.alreadyJoined) {
      router.push(`/dashboard/joined-campaigns/${campaignId}`)
    }
  }, [state, router, campaignId])

  return (
    <form action={formAction}>
      <Button
        size="lg"
        className="w-full"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Joining..." : "Join Campaign"}
      </Button>

      {state.message && (
        <p className="mt-2 text-sm">
          {state.message}
        </p>
      )}
    </form>
  )
}

export default JoinCampaignForm