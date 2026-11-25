"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"
import { redirect } from "next/navigation"
import type { JoinCampaignState } from "@/features/campaigns/types/join-campaign-state"

export const joinCampaign = async (
  campaignId: string,
  _previousState: JoinCampaignState,
  _formData: FormData
) => {
  const parsedData = campaignIdSchema.safeParse({ campaignId })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid campaign ID.",
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect(`/login?next=${encodeURIComponent(`/campaigns/${parsedData.data.campaignId}`)}`)
  }

  const { data, error } = await supabase.rpc("join_campaign", {
    p_campaign_id: parsedData.data.campaignId,
  })

  if (error) {
    console.error("Failed to join campaign:", error)

    return {
      success: false as const,
      message: "Unable to join this campaign. It may be closed or unavailable.",
    }
  }

  if (!data) {
    return {
      success: true as const,
      alreadyJoined: true,
      message: "You have already joined this campaign.",
    }
  }

  return {
    success: true as const,
    alreadyJoined: false,
    message: "You have successfully joined this campaign.",
  }
}