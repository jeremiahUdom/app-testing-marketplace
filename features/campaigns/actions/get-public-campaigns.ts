
"use server"

import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"

const PAGE_SIZE = 12

export const getPublicCampaigns = async (page = 1) => {
  if (!Number.isInteger(page) || page < 1) {
    return {
      success: false,
      message: "Invalid page number.",
      campaigns: [],
      totalCount: 0,
      totalPages: 0,
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const { data, count, error } = await supabase
    .from("public_campaigns")
    .select("id, app_name, app_icon_url, description, is_demo", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to)

  if (error) {
    console.error("Failed to fetch public campaigns:", error.message)

    return {
      success: false,
      message: "Unable to fetch campaigns.",
      campaigns: [],
      totalCount: 0,
      totalPages: 0,
    }
  }

  const campaigns = data.flatMap((campaign) => {
    if (
      campaign.id === null ||
      campaign.app_name === null ||
      campaign.description === null
    ) {
      return []
    }

    return [
      {
        id: campaign.id,
        appName: campaign.app_name,
        appIconUrl: campaign.app_icon_url,
        description: campaign.description,
        isDemo: campaign.is_demo,
      },
    ]
  })

  return {
    success: true,
    message: "Campaigns fetched successfully.",
    campaigns,
    totalCount: count ?? 0,
    totalPages: Math.ceil((count ?? 0) / PAGE_SIZE),
  }
}
