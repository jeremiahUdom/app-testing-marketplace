"use server"

import { auth } from "@/auth"
import { CreateCampaignState } from "../types/createCampaignState"
import { redirect } from "next/navigation"
import { createCampaignSchema } from "@/lib/validation/campaign"
import { treeifyError } from "zod"
import { prisma } from "@/lib/prisma"
import { REWARD_PER_TESTER } from "../constants/constants"

export const createCampaign = async(prevState: CreateCampaignState, formData: FormData): Promise<CreateCampaignState> => {
  // get the currently signed in user
  const session = await auth()
    
  // if there is no signed in user redirect visitor to auth page
  if (!session?.user) {
    redirect("/auth")
  }

  if (!session.user.id){
    redirect("/auth")
  }

  const userId = session.user.id

  // validate campaign creation form data
  const validatedFields = createCampaignSchema.safeParse({
    appName: formData.get("appName"),
    googlePlayTestLink: formData.get("googlePlayTestLink"),
    description: formData.get("description"),
    instructions: formData.getAll("instructions").filter((instruction) => instruction.toString().trim() !== ""),
    testersNeeded: formData.get("testersNeeded"),
    appIconUrl: formData.get("appIconUrl")?.toString().trim() || undefined,
  })

  // check if validation was successful
  if (!validatedFields.success) {
    // return error if validation was not successful
    const tree = treeifyError(validatedFields.error)
    return {
      success: false,
      message: "Please correct the highlighted fields",
      errors: {
        appName: tree.properties?.appName?.errors,
        googlePlayTestLink: tree.properties?.googlePlayTestLink?.errors,
        description: tree.properties?.description?.errors,
        instructions: tree.properties?.instructions?.errors,
        testersNeeded: tree.properties?.testersNeeded?.errors,
        appIconUrl: tree.properties?.appIconUrl?.errors,
      },
    }
  }

  const totalReward = validatedFields.data.testersNeeded * REWARD_PER_TESTER

  try {
    // if atleast operation fails from this transaction, everything fails
    await prisma.$transaction(async (tx) => {
      // attempt to decrement users total credits
      // it finds users whose id matched userId and has credits > totalReward
      // by default this method should return multiple rows, but id col is unique so only one row will be returned.
      // if user is found, it deducts the totalReward from the users credits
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

      // if no row is returned, that means the user does not have enough credits
      if (result.count === 0) {
        // TODO: handle this error properly
        throw new Error("INSUFFICIENT_CREDITS")
      }

      // if credit deduction is successful, create the campaign
      await tx.campaign.create({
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
        }
      })

      // create a transaction for the credit that was deducted from the users account for the campaign creation
      await tx.creditTransaction.create({
        data: {
          amount: -totalReward,
          description: `Created campaign: ${validatedFields.data.appName}`,
          type: "CREATE_CAMPAIGN",
          userId: userId,
        }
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
      message: "Something went wrong. Please try again.",
      errors: {},
    }
  }
  redirect("/dashboard/campaigns")
}