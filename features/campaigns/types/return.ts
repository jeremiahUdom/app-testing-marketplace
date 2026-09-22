import { CampaignParticipant } from "@/generated/prisma/client"
import { AvailableCampaign, CampaignDetails, CreatedCampaign, CreatedCampaignDetails, CreditTransaction, Feedback, JoinedCampaign, JoinedCampaignDetails, UserActivity } from "./campaign"
import { ServerActionResponse } from "@/types/types"

export type CreateCampaignState = {
  success: boolean
  message: string
  errors?: {
    appName?: string[]
    googlePlayTestLink?: string[]
    description?: string[]
    instructions?: string[]
    testersNeeded?: string[]
    appIconUrl?: string[]
    testingPeriod?: string[]
  }
}

export interface GetCreatedCampaignResponse extends ServerActionResponse {
  data: CreatedCampaign[]
}

export interface GetJoinedCampaignResponse extends ServerActionResponse {
  data: JoinedCampaign[]
}

export interface GetUserActivitiesResponse extends ServerActionResponse {
  data: UserActivity[]
}

export interface GetCampaignsDetailsResponse extends ServerActionResponse {
  data: CampaignDetails | null
}

export interface GetAvailableCampaignsResponse extends ServerActionResponse {
  data: AvailableCampaign[]
}

export interface GetCreditTransactionResponse extends ServerActionResponse {
  data: CreditTransaction[]
}

export interface GetJoinedCampaignsDetailsResponse extends ServerActionResponse {
  data: JoinedCampaignDetails | null
}

export interface PostFeedbackResponse extends ServerActionResponse {
  feedback: Feedback | null
}

export interface GetCreatedCampaignsDetailsResponse extends ServerActionResponse {
  data: CreatedCampaignDetails | null
}

export interface ApproveSubmissionResponse extends ServerActionResponse {
  participant: CampaignParticipant | null,
}