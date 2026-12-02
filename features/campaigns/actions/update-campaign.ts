
"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import z from "zod"

import { createClient } from "@/lib/supabase/server"
import { campaignIdSchema } from "@/features/campaigns/schema/campaign-id-schema"
import { createCampaignSchema } from "@/features/campaigns/schema/campaign-schema"

type UpdateCampaignResult = {
  success: false
  message: string
  errors?: ReturnType<typeof z.treeifyError>
} | {
  success: true
  message: string
  warning?: string
}

export const updateCampaign = async (
  campaignId: string,
  formData: FormData,
  removeExistingIcon: boolean
): Promise<UpdateCampaignResult> => {
  const parsedId = campaignIdSchema.safeParse({ campaignId })

  if (!parsedId.success) {
    return {
      success: false,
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
    redirect(`/login?next=/dashboard/created-campaigns/${parsedId.data.campaignId}/edit`)
  }

  const parsedData = createCampaignSchema.safeParse({
    appName: formData.get("appName"),
    appIcon: formData.get("appIcon") ?? null,
    description: formData.get("description"),
    instructions: formData.getAll("instructions"),
    testingLink: formData.get("testingLink"),
    contactEmail: formData.get("contactEmail"),
  })

  if (!parsedData.success) {
    return {
      success: false,
      message: "Please check your campaign details and try again.",
      errors: z.treeifyError(parsedData.error),
    }
  }

  const campaign = parsedId.data.campaignId
  const campaignData = parsedData.data

  // Verify that the authenticated user owns this campaign.
  const { data: ownedCampaign, error: ownershipError } = await supabase
    .from("campaigns")
    .select("id")
    .eq("id", campaign)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (ownershipError || !ownedCampaign) {
    return {
      success: false,
      message: "Campaign not found or you do not have permission to edit it.",
    }
  }

  const filePath = `${campaign}/icon.png`

  let warning: string | undefined
  let appIconUrl: string | null | undefined

  // Upload a replacement icon when a new file was selected.
  if (campaignData.appIcon) {
    const { error: uploadError } = await supabase.storage
      .from("campaign-icons")
      .upload(filePath, campaignData.appIcon, {
        contentType: campaignData.appIcon.type,
        upsert: true,
      })

    if (uploadError) {
      console.error("Campaign icon upload failed:", uploadError.message)

      return {
        success: false,
        message: "Unable to upload the new app icon. Please try again.",
      }
    }

    const { data: publicUrlData } = supabase.storage
      .from("campaign-icons")
      .getPublicUrl(filePath)

    appIconUrl = publicUrlData.publicUrl
  } else if (removeExistingIcon) {
    // Clear the database URL before deleting the stored image.
    appIconUrl = null
  }

  const updateData = {
    app_name: campaignData.appName,
    description: campaignData.description,
    instructions: campaignData.instructions,
    testing_link: campaignData.testingLink,
    contact_email: campaignData.contactEmail,
    ...(appIconUrl !== undefined && { app_icon_url: appIconUrl }),
  }

  const { error: updateError } = await supabase
    .from("campaigns")
    .update(updateData)
    .eq("id", campaign)
    .eq("owner_id", user.id)

  if (updateError) {
    console.error("Campaign update failed:", updateError.message)

    return {
      success: false,
      message: "Unable to update your campaign. Please try again.",
    }
  }

  // Delete the old icon after successfully clearing its database URL.
  if (removeExistingIcon && !campaignData.appIcon) {
    const { error: deleteError } = await supabase.storage
      .from("campaign-icons")
      .remove([filePath])

    if (deleteError) {
      console.error("Campaign icon deletion failed:", deleteError.message)

      warning = "Your campaign was updated, but the old app icon could not be deleted from storage."
    }
  }

  return {
    success: true,
    message: "Campaign updated successfully.",
    warning,
  }
}
