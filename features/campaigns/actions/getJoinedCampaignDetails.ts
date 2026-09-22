import { prisma } from "@/lib/prisma"
import { GetJoinedCampaignsDetailsResponse } from "../types/return"
import { JoinedCampaignDetails } from "../types/campaign"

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