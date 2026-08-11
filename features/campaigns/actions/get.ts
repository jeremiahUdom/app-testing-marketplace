import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { FILTER_STATUS_MAP } from "../lib/constants/constants"
import { CreatedCampaign, Filter, GetCreatedCampaignResponse } from "../types/campaign"

export const getCreatedCampaigns = async (filter:Filter):Promise<GetCreatedCampaignResponse> => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth")
  }

  const userId = session.user.id

  const statuses = FILTER_STATUS_MAP[filter]

  try {
    // TODO: Add pagination to campaign list when the number of campaigns grows.
    const campaigns = await prisma.campaign.findMany({
      where: {
        creatorId: userId,
        status: {
          in: statuses
        },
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

    const data: CreatedCampaign[] = campaigns.map((campaign) => ({
      id: campaign.id,
      appName: campaign.appName,
      appIconUrl: campaign.appIconUrl,
      status: campaign.status,
      needed: campaign.testersNeeded,
      joined: campaign._count.campaignParticipants,
      reserved: campaign.creditsDeposited,
    }))

    return {
      success: true,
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