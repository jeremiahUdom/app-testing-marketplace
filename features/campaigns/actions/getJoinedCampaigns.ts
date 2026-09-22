import { prisma } from "@/lib/prisma"
import { CampaignFilter, JoinedCampaign } from "../types/campaign"
import { GetJoinedCampaignResponse } from "../types/return"
import { JOINED_CAMPAIGN_FILTER_MAP } from "../lib/constants/constants"

export const getJoinedCampaigns = async (filter: CampaignFilter, userId: string): Promise<GetJoinedCampaignResponse> => {
  const statuses = JOINED_CAMPAIGN_FILTER_MAP[filter]

  try {
    // TODO: Add pagination to campaign list when the number of campaigns grows.
    const campaigns = await prisma.campaignParticipant.findMany({
      where: {
        userId,
        status: {
          in: statuses,
        },
      },
      select: {
        joinedAt: true,
        testDeadline: true,
        status: true,

        campaign: {
          select: {
            id: true,
            appIconUrl: true,
            appName: true,
            status: true,
            
            creator: {
              select: {
                username: true,
              }
            }
          },
        }
      },
      orderBy: {
        joinedAt: "desc",
      }
    })

    const data: JoinedCampaign[] = campaigns.map((item) => ({
      id: item.campaign.id,
      appName: item.campaign.appName,
      appIconUrl: item.campaign.appIconUrl,
      status: item.campaign.status,
      participantStatus: item.status,
      joinedAt: item.joinedAt,
      testDeadline: item.testDeadline,
      creator: {
        username: item.campaign.creator.username,
      }
    }))

    return {
      success: true,
      message: "Campaigns fetched successfully",
      error: null,
      data: data,
    }
  } catch (error) {
    console.error("Failed to fetch joined campaigns:", error)

    return {
      success: false,
      message: "Failed to fetch joined campaigns",
      error: "FETCH_CAMPAIGNS_FAILED",
      data: [],
    }
  }
}