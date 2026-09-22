import { prisma } from "@/lib/prisma"
import { CREATED_CAMPAIGN_FILTER_MAP } from "../lib/constants/constants"
import { CampaignFilter } from "../types/campaign"
import { GetCreatedCampaignResponse } from "../types/return"
import { Campaign } from "@/generated/prisma/client"


export const getMyCreatedCampaigns = async (
  filter: CampaignFilter, 
  userId: string,
):Promise<GetCreatedCampaignResponse> => {
  const status = CREATED_CAMPAIGN_FILTER_MAP[filter]

  try {
    // TODO: Add pagination to campaign list when the number of campaigns grows.
    const campaigns = await prisma.campaign.findMany({
      where: {
        creatorId: userId,
        status,
      },
      select: {
        id: true,
        appName: true,
        appIconUrl: true,
        status: true,
        testersNeeded: true,
        creditsDeposited: true,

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

    const data = campaigns.map((campaign) => ({
      id: campaign.id,
      appName: campaign.appName,
      appIconUrl: campaign.appIconUrl,
      status: campaign.status,
      testersNeeded: campaign.testersNeeded,
      testersJoined: campaign._count.campaignParticipants,
      creditsDeposited: campaign.creditsDeposited,
    }))

    return {
      success: true,
      error: null,
      message: "Campaigns fetched successfully",
      data: data,
    }
  } catch (error) {
    // catch other errors
    console.error("Failed to fetch created campaigns:", error)

    return {
      success: false,
      message: "Failed to fetch campaigns",
      error: "FETCH_CAMPAIGNS_FAILED",
      data: [],
    }
  }
}