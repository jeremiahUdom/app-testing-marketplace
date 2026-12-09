
"use server"

import { cookies } from "next/headers"
import { z } from "zod"

import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"

const updateParticipationSchema = z.object({
  campaignId: campaignIdSchema.shape.campaignId,
  status: z.enum(["completed", "left"]),
})

export const updateCampaignParticipation = async (
  campaignId: string,
  status: "completed" | "left",
) => {
  const parsedData = updateParticipationSchema.safeParse({
    campaignId,
    status,
  })

  if (!parsedData.success) {
    return {
      success: false as const,
      message: "Invalid participation update.",
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { error } = await supabase.rpc("update_campaign_participation", {
    p_campaign_id: parsedData.data.campaignId,
    p_status: parsedData.data.status,
  })

  if (error) {
    console.error("Failed to update campaign participation:", error)

    return {
      success: false as const,
      message: "Unable to update campaign participation.",
    }
  }

  return {
    success: true as const,
    message:
      parsedData.data.status === "completed"
        ? "Campaign marked as completed."
        : "You have left the campaign.",
  }
}
