"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { createCampaignSchema } from "@/lib/validation/campaign"
import { treeifyError } from "zod"
import { prisma } from "@/lib/prisma"
import { REWARD_PER_TESTER } from "../lib/constants/constants"
import { CreateCampaignState, JoinCampaignResponse } from "../types/campaign"
import { Prisma } from "@/generated/prisma/client"

export const createCampaign = async(_prevState: CreateCampaignState, formData: FormData): Promise<CreateCampaignState> => {
  const session = await auth()
    
  if (!session?.user?.id) redirect("/auth")

  const userId = session.user.id

  const validatedFields = createCampaignSchema.safeParse({
    appName: formData.get("appName"),
    googlePlayTestLink: formData.get("googlePlayTestLink"),
    description: formData.get("description"),
    instructions: formData.getAll("instructions").filter((instruction) => instruction.toString().trim() !== ""),
    testersNeeded: formData.get("testersNeeded"),
    appIconUrl: formData.get("appIconUrl")?.toString().trim() || undefined,
    testingPeriod: formData.get("testingPeriod"),
  })

  if (!validatedFields.success) {
    const tree = treeifyError(validatedFields.error)

    return {
      success: false,
      message: "Please review the form and fix the highlighted fields.",
      errors: {
        appName: tree.properties?.appName?.errors,
        googlePlayTestLink: tree.properties?.googlePlayTestLink?.errors,
        description: tree.properties?.description?.errors,
        instructions: tree.properties?.instructions?.errors,
        testersNeeded: tree.properties?.testersNeeded?.errors,
        appIconUrl: tree.properties?.appIconUrl?.errors,
        testingPeriod: tree.properties?.testingPeriod?.errors
      },
    }
  }

  const totalReward = validatedFields.data.testersNeeded * REWARD_PER_TESTER

  try {
    await prisma.$transaction(async (tx) => {
      // 1. Deduct/escrow credits
      const result = await tx.user.updateMany({
        where: {
          id: userId,
          credits: {
            gte: totalReward,
          },
        },
        data: {
          credits: {
            decrement: totalReward,
          },
        },
      })

      if (result.count === 0) {
        // INSUFFICIENT CREDITS ERROR
        throw new Error("INSUFFICIENT_CREDITS")
      }

      // 2. Create campaign
      const campaign = await tx.campaign.create({
        data: {
          appName: validatedFields.data.appName,
          googlePlayTestLink: validatedFields.data.googlePlayTestLink,
          description: validatedFields.data.description,
          testInstructions: validatedFields.data.instructions,
          testersNeeded: validatedFields.data.testersNeeded,
          creditsDeposited: totalReward,
          creditsRemaining: totalReward,
          creatorId: userId,
          appIconUrl: validatedFields.data.appIconUrl,
          testingPeriod: validatedFields.data.testingPeriod,
        }
      })

      // 3. Record credit transaction
      const creditTransaction = await tx.creditTransaction.create({
        data: {
          amount: -totalReward,
          description: `Created campaign: ${validatedFields.data.appName}`,
          type: "CREDIT_DEBIT",
          userId: userId,
        }
      })

      // 4. Record activities
      await tx.userActivity.createMany({
        data: [
          {
            userId,
            type: "CAMPAIGN_CREATED",
            campaignId: campaign.id,
          },
          {
            userId,
            type: "CREDITS_DEPOSITED",
            campaignId: campaign.id,
            creditTransactionId: creditTransaction.id,
            metadata: {
              amount: totalReward,
            },
          },
        ],
      })
    })
  } catch (error) {
    console.error("error creating campaign", error)

    if (error instanceof Error && error.message === "INSUFFICIENT_CREDITS") {
      return {
        success: false,
        message: "You don't have enough credits to create this campaign.",
        errors: {},
      }
    }

    return {
      success: false,
      message: "We couldn't create your campaign. Please try again",
      errors: {},
    }
  }
  redirect("/dashboard/campaigns?tab=created&status=all")
}

export const joinCampaign = async(_prevState: JoinCampaignResponse, formData: FormData): Promise<JoinCampaignResponse> => {
  const session = await auth()

  if (!session?.user?.id){
    redirect("/auth")
  }

  const userId = session.user.id
  const campaignId = formData.get("campaignId")

  if (typeof campaignId !== "string" || !campaignId.trim()) {
    return {
      success: false,
      message: "Invalid campaign ID.",
      error: "INVALID_CAMPAIGN_ID",
    }
  }

  try {
    await prisma.$transaction(async (tx) => {
      // 1. find the campaign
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
              campaignParticipants: true,
            },
          },
        },
      })

      if (!campaign) {
        throw new Error("CAMPAIGN_NOT_FOUND")
      }

      if (campaign.creatorId === userId) {
        throw new Error("CANNOT_JOIN_OWN_CAMPAIGN")
      } 

      if (campaign.status !== "OPEN") {
        throw new Error("CAMPAIGN_NOT_OPEN")
      }

      if (campaign._count.campaignParticipants >= campaign.testersNeeded) {
        throw new Error("CAMPAIGN_FULL")
      }

      const joinedAt = new Date()
      const testDeadline = new Date(joinedAt)
      testDeadline.setDate(
        testDeadline.getDate() + campaign.testingPeriod
      )

      // 2. create participation
      const participant = await tx.campaignParticipant.create({
        data: {
          campaignId,
          userId,
          joinedAt,
          testDeadline,
        },
      })

      // 3. create activity
      await tx.userActivity.createMany({
        data: [
          {
            userId,
            type: "CAMPAIGN_JOINED",
            campaignId,
            actorId: participant.id,
          },
          {
            userId: campaign.creatorId,
            type: "TESTER_JOINED",
            campaignId,
            actorId: participant.id,
          },
        ],
      })

      const testersJoined = campaign._count.campaignParticipants + 1

      if (testersJoined >= campaign.testersNeeded) {
        // 4. update status when full
        await tx.campaign.update({
          where: {
            id: campaignId,
          },
          data: {
            status: "FULL",
          },
        })
      }
    },{
      isolationLevel: "Serializable"
    })
  } catch (error) {
    console.error("Failed to join campaign:", error)

    // Our application errors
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
      }
    }

    // User already joined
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

    // Concurrent transaction conflict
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

    // Everything else
    return {
      success: false,
      message: "We couldn't join this campaign. Please try again.",
      error: "JOIN_CAMPAIGN_FAILED",
    }
  }

  redirect("/dashboard/campaigns?tab=joined&status=all")
}