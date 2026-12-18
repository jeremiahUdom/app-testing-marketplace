"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"

type JoinedCampaignDetails = {
  campaign_id: string
  app_name: string
  app_icon_url: string | null
  description: string
  instructions: string[]
  testing_link: string
  contact_email: string
  campaign_status: "open" | "closed"
  participation_status: "joined" | "completed" | "left"
  is_demo: boolean
}

export const getJoinedCampaignDetails = async (campaignId: string) => {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const parsedData = campaignIdSchema.safeParse({ campaignId })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid campaign ID.",
      campaign: null,
    }
  }

  const { data, error } = await supabase
    .rpc("get_joined_campaign_details", {
      p_campaign_id: parsedData.data.campaignId,
    })
    .maybeSingle()

  if (error) {
    console.error("Failed to fetch joined campaign details:", error)

    return {
      success: false as const,
      message: "Unable to load campaign details.",
      campaign: null,
    }
  }

  if (!data) {
    return {
      success: false as const,
      message: "Campaign not found.",
      campaign: null,
    }
  }

  return {
    success: true as const,
    message: "Campaign details fetched successfully.",
    campaign: data as JoinedCampaignDetails,
  }
}