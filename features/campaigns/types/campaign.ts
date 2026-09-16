import { Campaign, CampaignParticipant, User } from "@/generated/prisma/client"
import { ActivityType, CampaignStatus, ParticipantStatus, ParticipantTaskStatus, TransactionType } from "@/generated/prisma/enums"
import { ServerActionResponse } from "@/types/types"
import { ReactNode } from "react"


export type Filter = "all" | "active" | "closed" | "cancelled"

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

export type CampaignTask = {
  id: string
  task: string
  order: number
  campaignId: string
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

export interface JoinedCampaignTask {
  id: string
  task: string
  order: number
  status: ParticipantTaskStatus
  completedAt: Date | null
}

export interface Feedback {
  id: string
  feedback: string
  createdAt: Date
}

export type GetCreatedCampaignResponse = {
  success: boolean
  message: string
  error?: string
  data: CreatedCampaign[]
}

export interface AvailableCampaign extends Omit<Campaign, "googlePlayTestLink" | "testInstructions" | "creditsRemaining" | "status" | "updatedAt" | "creatorId" | "testingPeriod"> {
  testersJoined: number
  createdAt: Date
}

export interface CampaignDetails extends Omit<Campaign, "googlePlayTestLink" | "creditsDeposited" | "creditsRemaining" | "updatedAt" | "creatorId" | "testingPeriod"> {
  testersJoined: number
  hasJoined: boolean,
  createdAt: Date
}

export interface JoinedCampaignDetails 
  extends Omit<
    Campaign, 
    "id" | "creditsDeposited" | "creditsRemaining" | "testersNeeded" | "testersJoined" | "createdAt" | "updatedAt" | "creatorId" | "testingPeriod"
  > {
  creator: Pick<User, "id" | "username">

  participant: Pick<CampaignParticipant, "id" | "creditsAwarded" | "status" | "joinedAt" | "testDeadline" | "completedAt" | "approvedAt" | "rejectedAt" | "rejectionReason">

  tasks: JoinedCampaignTask[]

  myFeedbacks: Feedback[]
}

export type CreatedCampaignTabItem = {
  value: string
  label: string
  count?: number
  icon?: ReactNode
}

export interface CreatedCampaignDetails extends Omit<Campaign, "updatedAt">  {
  testersJoined: number,
  tasks: Omit<CampaignTask, "createdAt" | "updatedAt">[],
  participants: {
    userId: string,
    status: ParticipantStatus,
    joinedAt: Date, 
    testDeadline: Date,
    image: string | null,
    username: string | null,
    email: string,
  }[]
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

export interface GetJoinedCampaignsDetailsResponse extends ServerActionResponse {
  data: JoinedCampaignDetails | null
}

export interface PostFeedbackResponse extends ServerActionResponse {
  feedback: Feedback | null
}

export interface GetCreatedCampaignsDetailsResponse extends ServerActionResponse {
  data: CreatedCampaignDetails | null
}

export type CompleteCampaignTestingResponse = ServerActionResponse

export type LeaveCampaignResponse = ServerActionResponse

export type ReviewCampaignCompletionResponse = ServerActionResponse
