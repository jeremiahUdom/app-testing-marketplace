import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { FILTER_STATUS_MAP } from "../lib/constants/constants"
import { AvailableCampaign, CampaignDetails, CreatedCampaign, CreditTransaction, Filter, GetAvailableCampaignsResponse, GetCampaignsDetailsResponse, GetCreatedCampaignResponse, GetCreditTransactionResponse, GetJoinedCampaignResponse, GetJoinedCampaignsDetailsResponse, GetRecentActivitiesResponse, JoinedCampaign, JoinedCampaignDetails, RecentActivity } from "../types/campaign"

export const getCreatedCampaigns = async (filter:Filter, userId: string):Promise<GetCreatedCampaignResponse> => {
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

export const getAvailableCampaigns = async (): Promise<GetAvailableCampaignsResponse> => {
  try {
    // TODO: Add pagination to campaign list when the number of campaigns grows.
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

export const getJoinedCampaigns = async (filter: Filter, userId: string): Promise<GetJoinedCampaignResponse> => {
  const statuses = FILTER_STATUS_MAP[filter]

  try {
    // TODO: Add pagination to campaign list when the number of campaigns grows.
    const campaigns = await prisma.campaignParticipant.findMany({
      where: {
        userId,
        campaign: {
          status: {
            in: statuses,
          },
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

export const getUserActivities = async (
  userId: string,
  limit = 5,
): Promise<GetRecentActivitiesResponse> => {
  try {
    const activities = await prisma.userActivity.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
      select: {
        id: true,
        type: true,
        createdAt: true,

        campaign: {
          select: {
            id: true,
            appName: true,
          },
        },

        actor: {
          select: {
            user: {
              select: {
                id: true,
                name: true,
                username: true,
              }
            }
          },
        },

        creditTransaction: {
          select: {
            id: true,
            amount: true,
            description: true,
            type: true,
          },
        },

        metadata: true,
      },
    })

    const data: RecentActivity[] = activities.map((activity) => ({
      id: activity.id,
      type: activity.type,
      createdAt: activity.createdAt,

      campaign: activity.campaign,
      actor: activity.actor?.user ?? null,
      creditTransaction: activity.creditTransaction,

      metadata: activity.metadata as Record<string, unknown> | null,
    }))

    return {
      success: true,
      message: "User activities fetched successfully",
      error: null,
      data,
    }
  } catch (error) {
    console.error("Failed to fetch user activities:", error)

    return {
      success: false,
      message: "Failed to fetch user activities",
      error: "FETCH_USER_ACTIVITIES_FAILED",
      data: [],
    }
  }
}

export const getCreditsTransactions = async (): Promise<GetCreditTransactionResponse> => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth")
  }

  const userId = session.user.id
  try {
    const creditTransactions = await prisma.creditTransaction.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        amount: true,
        description: true,
        type: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      }
    })

    const data: CreditTransaction[] = creditTransactions.map((item) => ({
      id: item.id,
      amount: item.amount,
      description: item.description,
      type: item.type,
      createdAt: item.createdAt,
    }))

    return {
      success: true,
      message: "Credit transactions fetched successfully",
      error: null,
      data
    }
  } catch (error) {
    console.error("Failed to fetch credits transactions:", error)

    return {
      success: false,
      message: "Failed to fetch credits transactions",
      error: "FETCH_CAMPAIGNS_FAILED",
      data: [],
    }
  }
}

export const getJoinedCampaignDetails = async (campaignId: string, userId: string): Promise<GetJoinedCampaignsDetailsResponse> => {
  try{
    const campaign = await prisma.campaign.findFirst({
      where: {
        id: campaignId,
      },
      select: {
        appName: true,
        appIconUrl: true,
        description: true,
        googlePlayTestLink: true,
        status: true,
        creator:{
          select: {
            id: true,
            username: true,
          }
        },
        campaignParticipants:{
          where:{
            userId,
          },
          select:{
            id: true,
            creditsAwarded: true,
            status: true,
            joinedAt: true,
            testDeadline: true,
            completedAt: true,
            approvedAt: true,
            rejectedAt: true,
            rejectionReason: true,

            participantTasks: {
              select: {
                id: true,
                status: true,
                completedAt: true,

                task: {
                  select: {
                    id: true,
                    task: true,
                    order: true,
                  },
                },
              },

              orderBy: {
                task: {
                  order: "asc",
                },
              },
            },

            feedbacks: {
              select: {
                id: true,
                feedback: true,
                createdAt: true,
              },
              orderBy: {
                createdAt: "asc",
              }
            }
          },
        },
        
      }
    })

    const participant = campaign?.campaignParticipants[0]

    const data: JoinedCampaignDetails | null = campaign && participant ? {
      appName: campaign.appName,
      appIconUrl: campaign.appIconUrl,
      description: campaign.description,
      googlePlayTestLink: campaign.googlePlayTestLink,
      status: campaign.status,
      creator: campaign.creator,
      participant: {
        id: participant.id,
        creditsAwarded: participant.creditsAwarded,
        status: participant.status,
        joinedAt: participant.joinedAt,
        testDeadline: participant.testDeadline,
        completedAt: participant.completedAt,
        approvedAt: participant.approvedAt,
        rejectedAt: participant.rejectedAt,
        rejectionReason: participant.rejectionReason,
      },
      tasks: participant.participantTasks.map((pt) => ({
        id: pt.id,
        task: pt.task.task,
        order: pt.task.order,
        status: pt.status,
        completedAt: pt.completedAt,
      })),
      myFeedbacks: participant.feedbacks,
    } : null

    return {
      success: true,
      message: "Campaign details fetched successfully",
      error: null,
      data,
    }
  } catch(error){
    console.error("Failed to fetch joined campaign details:", error)

    return {
      success: false,
      message: "Failed to fetch campaign details",
      error: "FETCH_JOINED_CAMPAIGN_DETAILS_FAILED",
      data: null,
    }
  }
}
