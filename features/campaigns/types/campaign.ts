import { ActivityType, CampaignStatus, ParticipantStatus, TransactionType } from "@/generated/prisma/enums"
import { ServerActionResponse } from "@/types/types"

export type Filter = "all" | "active" | "completed" | "cancelled"

export interface Campaign {
  id: string
  appName: string
  appIconUrl: string | null
  description: string
  googlePlayTestLink: string
  testInstructions: string[]
  testersNeeded: number
  status: CampaignStatus
  creditsDeposited: number
  creditsRemaining: number
}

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

export type JoinCampaignResponse = {
  success: boolean
  message: string
  error: string | null
}

export type CreatedCampaign = {
  id: string
  appName: string
  appIconUrl: string | null
  status: CampaignStatus
  needed: number
  joined: number
  reserved: number
}

export type JoinedCampaign = {
  id: string
  appName: string
  appIconUrl: string | null
  status: CampaignStatus
  participantStatus: ParticipantStatus
  joinedAt: Date
  testDeadline: Date
  creator: {
    username: string | null
  }
}

export type CreditTransaction = {
  id: string
  amount: number
  description: string | null
  type: TransactionType
  createdAt: Date
}

export type RecentActivity = {
  id: string
  type: ActivityType
  createdAt: Date
  
  campaign: {
    id: string
    appName: string
  } | null

  actor: {
    id: string
    name: string | null
    username: string | null
  } | null

  creditTransaction: {
    id: string
    amount: number
    description: string | null
    type: TransactionType
  } | null

  metadata: Record<string, unknown> | null
}

export type GetCreatedCampaignResponse = {
  success: boolean
  message: string
  error?: string
  data: CreatedCampaign[]
}

export interface AvailableCampaign extends Omit<Campaign, "googlePlayTestLink" | "testInstructions" | "creditsRemaining" | "status"> {
  testersJoined: number
  createdAt: Date
}

export interface CampaignDetails extends Omit<Campaign, "googlePlayTestLink" | "creditsDeposited" | "creditsRemaining"> {
  testersJoined: number
  hasJoined: boolean,
  createdAt: Date
}

export interface GetAvailableCampaignsResponse extends ServerActionResponse {
  data: AvailableCampaign[]
}

export interface GetCampaignsDetailsResponse extends ServerActionResponse {
  data: CampaignDetails | null
}

export interface GetJoinedCampaignResponse extends ServerActionResponse {
  data: JoinedCampaign[]
}

export interface GetRecentActivitiesResponse extends ServerActionResponse {
  data: RecentActivity[]
}

export interface GetCreditTransactionResponse extends ServerActionResponse {
  data: CreditTransaction[]
}