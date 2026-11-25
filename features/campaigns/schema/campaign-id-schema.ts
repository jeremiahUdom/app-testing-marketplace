import { z } from "zod"

export const campaignIdSchema = z.object({
  campaignId: z.uuid("Invalid campaign ID."),
})

export type CampaignIdInput = z.infer<typeof campaignIdSchema>