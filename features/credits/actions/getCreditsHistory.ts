import { prisma } from "@/lib/prisma"
import { GetCreditHistoryResponse } from "../types/credits"

export const getCreditsHistory = async (
  userId: string
): Promise<GetCreditHistoryResponse> => {
  try {
    const creditHistory = await prisma.creditTransaction.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return {
      success: true,
      error: null,
      message: "Credits history fetched successfully",
      data: creditHistory,
    }
  } catch (error) {
    console.error("Failed to fetch credit history:", error)

    return {
      success: false,
      error: "Failed to fetch credit history",
      message: "Something went wrong while fetching your credit history",
      data: [],
    }
  }
}