
"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "../schema/campaign-id-schema"

export const getCampaignById = async (campaignId: string) => {
  const parsedData = campaignIdSchema.safeParse({ campaignId })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid campaign ID.",
      campaign: null,
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let isOwner = false
  let hasJoined = false

  if (user) {
    const [
      { data: ownedCampaign, error: ownerError },
      { data: membership, error: membershipError },
    ] = await Promise.all([
      supabase
        .from("campaigns")
        .select("id")
        .eq("id", parsedData.data.campaignId)
        .eq("owner_id", user.id)
        .maybeSingle(),

      supabase
        .from("campaign_members")
        .select("id")
        .eq("campaign_id", parsedData.data.campaignId)
        .eq("user_id", user.id)
        .maybeSingle(),
    ])

    if (ownerError || membershipError) {
      console.error("Failed to check campaign access:", {
        ownerError,
        membershipError,
      })

      return {
        success: false as const,
        message: "Unable to load campaign.",
        campaign: null,
      }
    }

    isOwner = !!ownedCampaign
    hasJoined = !!membership
  }

  const { data, error } = await supabase
    .from("public_campaign_details")
    .select("id, app_name, app_icon_url, description, instructions, is_demo")
    .eq("id", parsedData.data.campaignId)
    .maybeSingle()


  if (error) {
    console.error("Failed to fetch campaign:", error)

    return {
      success: false as const,
      message: "Unable to load campaign.",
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

  if (!data.id) {
    return {
      success: false as const,
      message: "Campaign not found.",
      campaign: null,
    }
  }

  return {
    success: true as const,
    message: "Campaign fetched successfully.",
    campaign: {
      id: data.id,
      appName: data.app_name,
      appIconUrl: data.app_icon_url,
      description: data.description,
      instructions: data.instructions ?? [],
      isDemo: data.is_demo,
      isOwner,
      hasJoined,
    },
  }
}
