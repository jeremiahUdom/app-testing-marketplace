import { prisma } from "@/lib/prisma"
import { GetCreditBalanceResponse } from "../types/credits"

export const getUserCreditBalance = async (
  userId: string
):Promise<GetCreditBalanceResponse> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId
      },
      select: {
        credits: true,
      }
    })

    if (!user) {
      return {
        success: false,
        error: "User not found",
        message: "Unable to fetch credit balance",
        data: null,
      }
    }

    return {
      success: true,
      error: null,
      message: "Credits balance fetched Successfully",
      data: user.credits
    }
  } catch (error) {
    console.error("Failed to fetch credit balance:", error)

    return {
      success: false,
      error: "Failed to fetch credit balance",
      message: "Something went wrong while fetching your credit balance",
      data: null,
    }
  }
}