"use server"

import { prisma } from "@/lib/prisma"
import { ApproveSubmissionResponse } from "../types/return"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { REWARD_PER_TESTER } from "../lib/constants/constants"
import { revalidatePath } from "next/cache"

export const approveParticipant = async (
  participantId: string, 
  campaignId: string
): Promise<ApproveSubmissionResponse> => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect(`/auth?callbackUrl=/dashboard/campaign/created/${campaignId}`)
  }

  const userId = session.user.id

  try {
    const result = await prisma.$transaction(async (tx) => {
      const participant = await tx.campaignParticipant.findUnique({
        where: {
          id: participantId,
        },
        include: {
          campaign: true,
        },
      })

      if (!participant) {
        throw new Error("Participant not found")
      }

      // Make sure the current user owns the campaign
      if (participant.campaign.creatorId !== userId) {
        throw new Error("You are not authorized to approve this submission")
      }

      // Approve participant
      const updatedParticipant = await tx.campaignParticipant.updateMany({
        where: {
          id: participantId,
          status: "SUBMITTED",
        },
        data: {
          status: "APPROVED",
          creditsAwarded: REWARD_PER_TESTER,
          approvedAt: new Date(),
        },
      })
      
      if (updatedParticipant.count === 0) {
        throw new Error("This submission has already been approved");
      }

      // Remove reward from campaign's remaining credits
      const updatedCampaign = await tx.campaign.updateMany({
        where: {
          id: participant.campaignId,
          creditsRemaining: {
            gte: REWARD_PER_TESTER,
          },
        },
        data: {
          creditsRemaining: {
            decrement: REWARD_PER_TESTER,
          },
        },
      })

      if (updatedCampaign.count === 0) {
        throw new Error("Campaign does not have enough credits")
      }

      // Give credits to tester
      await tx.user.update({
        where: {
          id: participant.userId,
        },
        data: {
          credits: {
            increment: REWARD_PER_TESTER,
          },
        },
      })

      // Create credit ledger entry
      const creditTransaction =
        await tx.creditTransaction.create({
          data: {
            amount: REWARD_PER_TESTER,
            type: "CREDIT_REWARD",
            description: `Reward for testing ${participant.campaign.appName}`,
            userId: participant.userId,
            campaignId: participant.campaignId,
          },
        })

      // Create activity entries
      await tx.userActivity.createMany({
        data: [
          {
            userId: participant.userId,
            type: "PARTICIPATION_APPROVED",
            campaignId: participant.campaignId,
            actorId: participant.id,
          },
          {
            userId: participant.userId,
            type: "CREDITS_EARNED",
            campaignId: participant.campaignId,
            creditTransactionId: creditTransaction.id,
            actorId: participant.id,
          },
        ],
      })

      const approvedParticipant = await tx.campaignParticipant.findUnique({
        where: {
          id: participantId,
        }
      })

      return approvedParticipant;
    })

    revalidatePath(`/dashboard/campaign/created/${campaignId}`)

    return {
      success: true,
      error: null,
      message: "Tester has been approved and credits have been released",
      participant: result,
    }
  } catch (error) {
    console.error("approveParticipant error:", error);

    return {
      success: false,
      error: "TESTER_APPROVAL_FAILED",
      message: "We couldn't release the credits. Please try again.",
      participant: null,
    }
  }
}