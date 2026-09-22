import { auth } from "@/auth"
import { GetCreditTransactionResponse } from "../types/return"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { CreditTransaction } from "../types/campaign"

export const getCreditsTransactions = async (): Promise<GetCreditTransactionResponse> => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth")
  }

  const userId = session.user.id
  try {
    const creditTransactions = await prisma.creditTransaction.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        amount: true,
        description: true,
        type: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      }
    })

    const data: CreditTransaction[] = creditTransactions.map((item) => ({
      id: item.id,
      amount: item.amount,
      description: item.description,
      type: item.type,
      createdAt: item.createdAt,
    }))

    return {
      success: true,
      message: "Credit transactions fetched successfully",
      error: null,
      data
    }
  } catch (error) {
    console.error("Failed to fetch credits transactions:", error)

    return {
      success: false,
      message: "Failed to fetch credits transactions",
      error: "FETCH_CAMPAIGNS_FAILED",
      data: [],
    }
  }
}