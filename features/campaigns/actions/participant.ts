"use server"

import { auth } from "@/auth"
import { CompleteCampaignTestingResponse } from "../types/campaign"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { CampaignStatus, ParticipantStatus } from "@/generated/prisma/enums"
import { revalidatePath } from "next/cache"

export const completeCampaignTesting = async (
  campaignId: string,
): Promise<CompleteCampaignTestingResponse> => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect(`/auth?callbackUrl=/dashboard/campaigns/joined/${campaignId}`)
  }

  if (!campaignId.trim()) {
    return {
      success: false,
      message: "Invalid campaign ID.",
      error: "INVALID_CAMPAIGN_ID",
    }
  }

  const userId = session.user.id

  try {
    const participant = await prisma.campaignParticipant.findUnique({
      where: {
        campaignId_userId: {
          campaignId,
          userId,
        },
      },
      select: {
        id: true,
        status: true,
        testDeadline: true,
        campaign: {
          select: {
            status: true,
          },
        },
      },
    })

    if (!participant) {
      return {
        success: false,
        message: "You are not a participant in this campaign.",
        error: "NOT_PARTICIPANT",
      }
    }

    if (
      participant.campaign.status === CampaignStatus.CANCELLED ||
      participant.campaign.status === CampaignStatus.CLOSED
    ) {
      return {
        success: false,
        message: "This campaign is no longer accepting completion submissions.",
        error: "CAMPAIGN_NOT_ACTIVE",
      }
    }

    if (participant.status === ParticipantStatus.SUBMITTED) {
      return {
        success: false,
        message: "Your completion has already been submitted and is awaiting review.",
        error: "COMPLETION_ALREADY_SUBMITTED",
      }
    }

    if (participant.status === ParticipantStatus.APPROVED) {
      return {
        success: false,
        message: "Your testing completion has already been approved.",
        error: "COMPLETION_ALREADY_APPROVED",
      }
    }

    if (participant.status === ParticipantStatus.WITHDRAWN) {
      return {
        success: false,
        message: "You have withdrawn from this campaign.",
        error: "PARTICIPATION_WITHDRAWN",
      }
    }

    const now = new Date()

    if (
      participant.status === ParticipantStatus.JOINED &&
      now < participant.testDeadline
    ) {
      return {
        success: false,
        message: "You can submit completion after the required testing period ends.",
        error: "TESTING_PERIOD_NOT_REACHED",
      }
    }

    const incompleteTasks = await prisma.campaignParticipantTask.count({
      where: {
        participantId: participant.id,
        status: {
          not: "COMPLETED",
        },
      },
    })

    if (incompleteTasks > 0) {
      return {
        success: false,
        message: `You still have ${incompleteTasks} task(s) to complete.`,
        error: "INCOMPLETE_TASKS",
      }
    }

    const result = await prisma.campaignParticipant.updateMany({
      where: {
        id: participant.id,
        status: {
          in: [
            ParticipantStatus.JOINED,
            ParticipantStatus.REJECTED,
          ],
        },
      },
      data: {
        status: ParticipantStatus.SUBMITTED,
        completedAt: now,
        rejectedAt: null,
        rejectionReason: null,
      },
    })

    if (result.count === 0) {
      return {
        success: false,
        message: "Your completion status changed. Please refresh and try again.",
        error: "COMPLETION_STATUS_CHANGED",
      }
    }

    revalidatePath(`/dashboard/campaigns/joined/${campaignId}`)

    return {
      success: true,
      message: "Your completion has been submitted for developer review.",
      error: null,
    }
  } catch (error) {
    console.error("Failed to submit campaign completion:", error)

    return {
      success: false,
      message: "We couldn't submit your completion. Please try again.",
      error: "COMPLETE_CAMPAIGN_FAILED",
    }
  }
}