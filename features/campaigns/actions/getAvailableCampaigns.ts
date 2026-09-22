import { prisma } from "@/lib/prisma"
import { GetAvailableCampaignsResponse } from "../types/return"
import { AvailableCampaign } from "../types/campaign"

export const getAvailableCampaigns = async (): Promise<GetAvailableCampaignsResponse> => {
  try {
    const campaigns = await prisma.campaign.findMany({
      where: {
        status: "OPEN",
      },
      select: {
        id: true,
        appName: true,
        appIconUrl: true,
        description: true,
        testersNeeded: true,
        creditsDeposited: true,
        createdAt: true,

        _count: {
          select: {
            campaignParticipants: true,
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    const data: AvailableCampaign[] = campaigns.map((campaign) => ({
      id: campaign.id,
      appName: campaign.appName,
      appIconUrl: campaign.appIconUrl,
      description: campaign.description,
      testersNeeded: campaign.testersNeeded,
      testersJoined: campaign._count.campaignParticipants,
      creditsDeposited: campaign.creditsDeposited,
      createdAt: campaign.createdAt,
    }))

    return {
      success: true,
      message: "Available campaigns fetched successfully",
      error: null,
      data
    }
  } catch (error) {
    // catch other errors
    console.error("Failed to fetch availaible campaigns:", error)

    return {
      success: false,
      message: "Failed to fetch campaigns",
      error: "FETCH_AVAILAIBLE_CAMPAIGNS_FAILED",
      data: [],
    }
  }
}