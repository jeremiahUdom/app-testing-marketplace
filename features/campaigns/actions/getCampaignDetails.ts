import { auth } from "@/auth"
import { CampaignDetails } from "../types/campaign"
import { GetCampaignsDetailsResponse } from "../types/return"
import { prisma } from "@/lib/prisma"

export const getCampaignDetails = async (id: string): Promise<GetCampaignsDetailsResponse> => {
  const session = await auth()
  const userId = session?.user?.id

  try {
    // return the first campaign that matches this id
    const campaign = await prisma.campaign.findFirst({
      where: {
        id,
      },
      select: {
        id: true,
        appName: true,
        appIconUrl: true,
        description: true,
        testersNeeded: true,
        status: true,
        createdAt: true,

        // returns the count of all the users who have joined this campaign and haven't withdrawn or have their participation expired
        _count: {
          select: {
            campaignParticipants: {
              where: {
                status: {
                  notIn: ["WITHDRAWN", "EXPIRED"],
                },
              },
            },
          }
        },

        // if a user is logged in, check if the user has already joined the campaign.
        campaignParticipants: userId ? {
          where: {
            userId,
          },
          select: {
            id: true,
          },
          take: 1,
        } : false,
      }
    })

    if (!campaign) {
      return {
        success: false,
        message: "Campaign not found",
        error: "DATA_NOT_FOUND",
        data: null,
      }
    }

    const data: CampaignDetails = {
      id: campaign.id,
      appName: campaign.appName,
      appIconUrl: campaign.appIconUrl,
      description: campaign.description,
      testersNeeded: campaign.testersNeeded,
      testersJoined: campaign._count.campaignParticipants,
      status: campaign.status,
      createdAt: campaign.createdAt,
      hasJoined: userId
        ? campaign.campaignParticipants.length > 0
        : false,
    }

    return {
      success: true,
      message: "Campaign details fetched successfully",
      error: null,
      data
    }
  } catch (error) {
    // catch other errors
    console.error("Failed to fetch campaign details:", error)

    return {
      success: false,
      message: "Failed to fetch campaign details",
      error: "FETCH_CAMPAIGN_DETAILS_FAILED",
      data: null,
    }
  }
}