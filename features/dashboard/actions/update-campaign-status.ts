
"use server"

import { cookies } from "next/headers"
import { z } from "zod"

import { createClient } from "@/lib/supabase/server"

const updateCampaignStatusSchema = z.object({
  campaignId: z.uuid(),
  status: z.enum(["open", "closed"]),
})

type UpdateCampaignStatusResult =
  | {
      success: false
      message: string
    }
  | {
      success: true
      message: string
      status: "open" | "closed"
    }

export const updateCampaignStatus = async (
  campaignId: string,
  status: "open" | "closed"
): Promise<UpdateCampaignStatusResult> => {
  const parsedData = updateCampaignStatusSchema.safeParse({
    campaignId,
    status,
  })

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid campaign status update.",
    }
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data, error } = await supabase
    .from("campaigns")
    .update({ status: parsedData.data.status })
    .eq("id", parsedData.data.campaignId)
    .select("id")
    .maybeSingle()

  if (error || !data) {
    return {
      success: false,
      message: "Unable to update campaign status. Please try again.",
    }
  }

  return {
    success: true,
    message: `Campaign ${parsedData.data.status === "closed" ? "closed" : "reopened"} successfully.`,
    status: parsedData.data.status,
  }
}
