export type CampaignStatus = "OPEN" | "FULL" | "COMPLETED" | "CANCELLED"

export interface Campaign {
  id: string
  appName: string
  description: string
  googlePlayTestLink: string
  testInstructions?: string
  testersNeeded: number
  status: CampaignStatus
  creditsDeposited: number
  creditsRemaining: number
}