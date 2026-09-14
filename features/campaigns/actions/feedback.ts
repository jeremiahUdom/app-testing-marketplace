"use server"

import { auth } from "@/auth";
import { PostFeedbackResponse } from "../types/campaign";
import { redirect } from "next/navigation";
import { campaignFeedbackSchema } from "../lib/validation/schemas";
import { prisma } from "@/lib/prisma";
import { ParticipantStatus } from "@/generated/prisma/enums";

export const postFeedback = async (
  campaignId: string,
  feedback: string,
): Promise<PostFeedbackResponse> => {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/auth?callbackUrl=/dashboard/campaign/joined/${campaignId}`);
  }

  const userId = session.user.id
  try {
    if (!campaignId) {
      console.error("Invalid campaign id")
      return {
        success: false,
        error: "INVALID_CAMPAIGN_ID",
        message: "Unable to submit feedback.",
        feedback: null,
      }
    }

    const validation = campaignFeedbackSchema.safeParse({
      feedback,
    })

    if (!validation.success) {
      return {
        success: false,
        error: "INVALID_INPUT",
        message: validation.error.issues[0].message,
        feedback: null,
      }
    }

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
      },
    })

    if (!participant) {
      return {
        success: false,
        error: "NOT_PARTICIPANT",
        message: "You are not a participant in this campaign.",
        feedback: null,
      }
    }

    const allowedStatuses: ParticipantStatus[] = [
      ParticipantStatus.JOINED,
      ParticipantStatus.SUBMITTED,
      ParticipantStatus.APPROVED,
      ParticipantStatus.REJECTED,
    ]

    if (!allowedStatuses.includes(participant.status)) {
      return {
        success: false,
        error: "FEEDBACK_NOT_ALLOWED",
        message: "You can no longer submit feedback for this campaign.",
        feedback: null,
      }
    }

    const newFeedback = await prisma.campaignFeedback.create({
      data: {
        feedback: validation.data.feedback,
        userId: participant.id,
        campaignId,
      },
    })

    return {
      success: true,
      error: "",
      message: "Feedback posted successfully",
      feedback: newFeedback,
    }
  } catch (error) {
    console.error("Failed to post campaign feedback:", error)

    return {
      success: false,
      error: "SUBMIT_FEEDBACK_FAILED",
      message: "Failed to submit feedback. Please try again.",
      feedback: null,
    }
  }
}