
"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Info } from "lucide-react"

import { Button } from "@/components/ui/button"
import { joinCampaign } from "@/features/campaigns/actions/join-campaign"
import type { JoinCampaignState } from "../types/join-campaign-state"

type JoinCampaignFormProps = {
  campaignId: string
}

const initialState: JoinCampaignState = {
  success: false,
  message: "",
}

const JoinCampaignForm = ({ campaignId }: JoinCampaignFormProps) => {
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

      <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          By joining, you agree that the campaign owner can see your email
          address and use it to add you to their Google Play testing programme.
        </p>
      </div>

      {state.message && (
        <p className="mt-2 text-sm">
          {state.message}
        </p>
      )}
    </form>
  )
}

export default JoinCampaignForm
