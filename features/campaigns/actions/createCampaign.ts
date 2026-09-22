import { auth } from "@/auth"
import { CreateCampaignState } from "../types/return"
import { redirect } from "next/navigation"
import { createCampaignSchema } from "@/lib/validation/campaign"
import { treeifyError } from "zod"
import { REWARD_PER_TESTER } from "../lib/constants/constants"
import { prisma } from "@/lib/prisma"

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
          testersNeeded: validatedFields.data.testersNeeded,
          creditsDeposited: totalReward,
          creditsRemaining: totalReward,
          creatorId: userId,
          appIconUrl: validatedFields.data.appIconUrl,
          testingPeriod: validatedFields.data.testingPeriod,
        }
      })

      //3. Record tasks
      await tx.campaignTask.createMany({
        data: validatedFields.data.instructions.map((instruction, index) => ({
          campaignId: campaign.id,
          task: instruction,
          order: index + 1,
        })),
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
