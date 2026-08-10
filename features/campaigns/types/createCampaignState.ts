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