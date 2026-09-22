import { ServerActionResponse } from "@/types/types";
import { JoinCampaignResponse } from "../types/campaign";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ParticipantStatus } from "@/generated/prisma/enums";
import { Prisma } from "@/generated/prisma/client";

export const joinCampaign = async(_prevState: JoinCampaignResponse, formData: FormData): Promise<ServerActionResponse> => {
  const session = await auth()
  const campaignId = formData.get("campaignId")

  if (!session?.user?.id){
    redirect(`/auth?callbackUrl=/campaign/${campaignId}`);
  }

  const userId = session.user.id

  if (typeof campaignId !== "string" || !campaignId.trim()) {
    return {
      success: false,
      message: "Invalid campaign ID.",
      error: "INVALID_CAMPAIGN_ID",
    }
  }

  try {
    await prisma.$transaction(async (tx) => {
      /* 1. Find the campaign and count only participants 
       who currently occupy a tester slot.
       Withdrawn participants no longer occupy a slot.
      */
      const campaign = await tx.campaign.findUnique({
        where: {
          id: campaignId,
        },
        select: {
          id: true,
          creatorId: true,
          status: true,
          testingPeriod: true,
          testersNeeded: true,

          _count: {
            select: {
              campaignParticipants: {
                where: {
                  status: {
                    not: ParticipantStatus.WITHDRAWN,
                  },
                },
              },
            },
          },
        },
      })

      if (!campaign) {
        throw new Error("CAMPAIGN_NOT_FOUND")
      }

      // A developer cannot join their own campaign.
      if (campaign.creatorId === userId) {
        throw new Error("CANNOT_JOIN_OWN_CAMPAIGN")
      } 

      // The campaign must still be accepting testers. 
      if (campaign.status !== "OPEN") { 
        throw new Error("CAMPAIGN_NOT_OPEN") 
      }

      /* 
        Check whether this user already has a participation
        record for this campaign.
        Because campaignId + userId is unique, a user can only
        have one CampaignParticipant row for a campaign.
      */
      const existingParticipant = await tx.campaignParticipant.findUnique({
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

      /* 
        The only existing status that is allowed to join again
        is WITHDRAWN. 
        JOINED -> already participating 
        COMPLETED -> waiting for review 
        APPROVED -> already finished 
        REJECTED -> still participating and can resubmit 
        WITHDRAWN -> allowed to rejoin
      */
      if (
        existingParticipant &&
        (existingParticipant.status !== ParticipantStatus.WITHDRAWN)
      ) {
        throw new Error("CAMPAIGN_ALREADY_JOINED")
      }
      
      // Make sure there is still a tester slot available.
      if (campaign._count.campaignParticipants >= campaign.testersNeeded) {
        throw new Error("CAMPAIGN_FULL")
      }

      // A new participation cycle starts now.
      const joinedAt = new Date()
      
      const testDeadline = new Date(joinedAt)
      testDeadline.setDate(
        testDeadline.getDate() + campaign.testingPeriod
      )

      // if there is an existing participant, reset the columns, else create a new row
      const participant = existingParticipant
        ? await tx.campaignParticipant.update({
            where: {
              id: existingParticipant.id,
            },
            data: {
              status: ParticipantStatus.JOINED,
              joinedAt,
              testDeadline,
              completedAt: null,
              approvedAt: null,
              rejectedAt: null,
              rejectionReason: null,
              creditsAwarded: 0,
            },
          })
        : await tx.campaignParticipant.create({
            data: {
              campaignId,
              userId,
              joinedAt,
              testDeadline,
            },
          })


      // 2. Get all tasks belonging to the campaign
      const tasks = await tx.campaignTask.findMany({
        where: {
          campaignId,
        },
        select: {
          id: true,
        },
      })

      /* 
        3. If this is a rejoin, reset the tester's 
        previous task progress. 
        This gives them a completely fresh testing cycle.
      */
      if (existingParticipant) {
        await tx.campaignParticipantTask.updateMany({
          where: {
            participantId: participant.id,
          },
          data: {
            status: "PENDING",
            completedAt: null,
          },
        })
      }

      /* 
        4. Make sure every campaign task has a corresponding 
        participant-task record. 
        skipDuplicates prevents duplicate task records if 
        the tester is rejoining.
      */
      await tx.campaignParticipantTask.createMany({
        data: tasks.map((task) => ({
          participantId: participant.id,
          taskId: task.id,
          status: 'PENDING',
        })),
        skipDuplicates: true,
      })

      /* 
        5. Record the join activity. 
        We keep the existing activity types rather than creating 
        a new activity enum just for rejoining
      */
      await tx.userActivity.createMany({
        data: [
          {
            userId,
            type: "TESTER_JOINED",
            campaignId,
            actorId: participant.id,
            metadata: {
              rejoined: Boolean(existingParticipant),
            },
          },
          {
            userId: campaign.creatorId,
            type: "TESTER_JOINED",
            campaignId,
            actorId: participant.id,
            metadata: {
              rejoined: Boolean(existingParticipant),
            },
          },
        ],
      })
    },{
      /* 
        Prevent two people from simultaneously taking 
        the same final tester slot.
      */
      isolationLevel: "Serializable"
    })
  } catch (error) {
    console.error("Failed to join campaign:", error)

    // Application errors we intentionally throw above.
    if (error instanceof Error) {
      switch (error.message) {
        case "CAMPAIGN_NOT_FOUND":
          return {
            success: false,
            message: "Campaign not found.",
            error: "CAMPAIGN_NOT_FOUND",
          }

        case "CANNOT_JOIN_OWN_CAMPAIGN":
          return {
            success: false,
            message: "You cannot join a campaign you created.",
            error: "CANNOT_JOIN_OWN_CAMPAIGN",
          }

        case "CAMPAIGN_NOT_OPEN":
          return {
            success: false,
            message: "This campaign is no longer accepting testers.",
            error: "CAMPAIGN_NOT_OPEN",
          }

        case "CAMPAIGN_FULL":
          return {
            success: false,
            message: "This campaign is already full.",
            error: "CAMPAIGN_FULL",
          }

        case "CAMPAIGN_ALREADY_JOINED":
          return {
            success: false,
            message: "You are already participating in this campaign.",
            error: "CAMPAIGN_ALREADY_JOINED",
          }
      }
    }

    /* 
      P2002 = unique constraint violation. 
      This is a safety net for the campaignId + userId 
      unique constraint.
    */
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "You have already joined this campaign.",
        error: "CAMPAIGN_ALREADY_JOINED",
      }
    }

    /* 
      P2034 = transaction conflict. 
      Another transaction changed the campaign while this 
      transaction was running.
    */
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2034"
    ) {
      return {
        success: false,
        message: "The campaign was just updated. Please try again.",
        error: "TRANSACTION_CONFLICT",
      }
    }

    return {
      success: false,
      message: "We couldn't join this campaign. Please try again.",
      error: "JOIN_CAMPAIGN_FAILED",
    }
  }

  redirect("/dashboard/campaigns?tab=joined&status=all")
}