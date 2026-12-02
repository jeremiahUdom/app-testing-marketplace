
"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"

export const getCreatedCampaignDetails = async (campaignId: string) => {
  const parsedData = campaignIdSchema.safeParse({ campaignId })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid campaign ID.",
    }
  }

  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return {
        success: false as const,
        message: "You must be logged in to view this campaign.",
      }
    }

    const { data: campaign, error } = await supabase
      .from("campaigns")
      .select(
        `
          id,
          app_name,
          app_icon_url,
          description,
          instructions,
          testing_link,
          contact_email,
          status
        `
      )
      .eq("id", parsedData.data.campaignId)
      .eq("owner_id", user.id)
      .maybeSingle()

    if (error) {
      console.error("Failed to fetch created campaign:", error)

      return {
        success: false as const,
        message: "Unable to load this campaign. Please try again later.",
      }
    }

    if (!campaign) {
      return {
        success: false as const,
        message: "Campaign not found.",
      }
    }

    return {
      success: true as const,
      campaign,
    }
  } catch (error) {
    console.error("Unexpected error fetching created campaign:", error)

    return {
      success: false as const,
      message: "Something went wrong. Please try again later.",
    }
  }
}
