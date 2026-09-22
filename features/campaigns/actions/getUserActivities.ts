import { prisma } from "@/lib/prisma"
import { GetUserActivitiesResponse } from "../types/return"
import { UserActivity } from "../types/campaign"

export const getUserActivities = async (
  userId: string,
  limit = 5,
): Promise<GetUserActivitiesResponse> => {
  try {
    const activities = await prisma.userActivity.findMany({
      where: {
        userId,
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

    const data: UserActivity[] = activities.map((activity) => ({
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