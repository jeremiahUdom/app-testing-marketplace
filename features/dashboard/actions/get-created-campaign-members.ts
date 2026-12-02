"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"

export const getCreatedCampaignMembers = async (campaignId: string) => {
  const parsedData = campaignIdSchema.safeParse({ campaignId })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid campaign ID.",
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data, error } = await supabase.rpc(
    "get_created_campaign_members",
    {
      p_campaign_id: parsedData.data.campaignId,
    }
  )

  if (error) {
    console.error("Failed to fetch campaign members:", error)

    return {
      success: false as const,
      message: "Unable to load campaign members. Please try again later.",
    }
  }

  return {
    success: true as const,
    members: data,
  }
}