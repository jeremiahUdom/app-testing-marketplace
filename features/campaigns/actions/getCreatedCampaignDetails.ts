import { prisma } from "@/lib/prisma"
import { GetCreatedCampaignsDetailsResponse } from "../types/return"
import { CreatedCampaignDetails } from "../types/campaign"

export const getCreatedCampaignDetails = async (
  campaignId: string,
  userId: string
): Promise<GetCreatedCampaignsDetailsResponse> => {

  try {
    const campaign = await prisma.campaign.findFirst({
      where: {
        id: campaignId,
        creatorId: userId,
      },
      select: {
        id: true,
        description: true,
        testersNeeded: true,
        status: true,
        creditsDeposited: true,
        creditsRemaining: true,
        createdAt: true,
        creatorId: true,
        appName: true,
        googlePlayTestLink: true,
        appIconUrl: true,
        testingPeriod: true,

        _count: {
          select: {
            campaignParticipants: true,
          },
        },

        campaignTasks: {
          select: {
            id: true,
            order: true,
            campaignId: true,
            task: true,
          }
        },

        campaignParticipants: {
          select: {
            id: true,
            status: true,
            joinedAt: true, 
            testDeadline: true,
            completedAt: true,

            user: {
              select: {
                id: true,
                image: true,
                username: true,
                email: true,
              }
            }
          }
        }
      }
    })

    const participants = campaign?.campaignParticipants
    const data: CreatedCampaignDetails | null = campaign && {
      id: campaign.id,
      description: campaign.description,
      testersNeeded: campaign.testersNeeded,
      status: campaign.status,
      creditsDeposited: campaign.creditsDeposited,
      creditsRemaining: campaign.creditsRemaining,
      createdAt: campaign.createdAt,
      creatorId: campaign.creatorId,
      appName: campaign.appName,
      googlePlayTestLink: campaign.googlePlayTestLink,
      appIconUrl: campaign.appIconUrl,
      testingPeriod: campaign.testingPeriod,
      testersJoined: campaign._count.campaignParticipants,
      tasks: campaign.campaignTasks,
      participants: participants ? participants?.map((item) => ({
        id: item.id,
        status: item.status,
        joinedAt: item.joinedAt, 
        testDeadline: item.testDeadline,
        image: item.user.image,
        username: item.user.username,
        email: item.user.email,
        userId: item.user.id,
        completedAt: item.completedAt,
      })) : []
    }

    return {
      success: true,
      error: null,
      message: "Campaign details fetched successfully",
      data,
    }
  } catch (error) {
    console.error("Error fetching campaign details", error)

    return {
      success: true,
      message: "Failed to fetch campaign details",
      error: "FETCH_CREATED_CAMPAIGN_DETAILS_FAILED",
      data: null
    }
  }
} 