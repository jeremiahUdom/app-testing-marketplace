import { CampaignStatus } from "@/generated/prisma/enums"

export type Filter = "all" | "active" | "completed" | "cancelled"

export interface Campaign {
  id: string
  appName: string
  description: string
  googlePlayTestLink: string
  testInstructions: string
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
  }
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

export type GetCreatedCampaignResponse = {
  success: boolean
  message: string
  error?: string
  data: CreatedCampaign[]
}