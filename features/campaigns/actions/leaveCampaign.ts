"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { ActivityType, ParticipantStatus } from "@/generated/prisma/client"
import { revalidatePath } from "next/cache"

export const leaveCampaign = async (campaignId: string) => {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      redirect(`/auth?callbackUrl=/dashboard/campaign/joined/${campaignId}`)
    }

    const userId = session.user.id

    if (!campaignId?.trim()) {
      return {
        success: false,
        error: "INVALID_CAMPAIGN_ID",
        message: "Invalid campaign ID.",
      }
    }

    const participant = await prisma.campaignParticipant.findUnique({
      where: {
        campaignId_userId: {
          campaignId,
          userId: session.user.id,
        },
      },
    })

    if (!participant) {
      return {
        success: false,
        error: "NOT_PARTICIPANT",
        message: "You are not a participant in this campaign.",
      }
    }

    if (
      participant.status !== ParticipantStatus.JOINED
    ) {
      return {
        success: false,
        error: "CANNOT_LEAVE",
        message: "You cannot leave the campaign in your current status.",
      }
    }

    await prisma.$transaction(async (tx) => {
      await tx.campaignParticipant.update({
        where: {
          id: participant.id,
        },
        data: {
          status: ParticipantStatus.WITHDRAWN,
        },
      })

      await tx.userActivity.create({
        data: {
          userId,
          type: ActivityType.PARTICIPATION_WITHDRAWN,
          campaignId,
          actorId: participant.id,
        }
      })
    })

    revalidatePath(`/dashboard/campaigns/joined/${campaignId}`)

    return {
      success: true,
      message: "You have left the campaign.",
    }
  } catch (error) {
    console.error("leaveCampaign error:", error)

    return {
      success: false,
      error: "LEAVE_CAMPAIGN_FAILED",
      message: "Failed to leave the campaign. Please try again.",
    }
  }
}