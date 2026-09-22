"use server"

import { auth } from "@/auth"
import { ParticipantTaskStatus } from "@/generated/prisma/enums"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export const toggleTaskStatus = async(participantTaskId: string, campaignId: string) => {
  const session = await auth()

  if (!session?.user?.id){
    redirect("/auth?callbackUrl=/dashboard/campaigns/joined/${campaignId}")
  }

  const userId = session.user.id 

  if (!participantTaskId?.trim()) {
    return {
      success: false,
      message: "Invalid task.",
      error: "INVALID_TASK_ID",
    }
  }

  try {
    const participantTask = await prisma.campaignParticipantTask.findUnique({
      where: {
        id: participantTaskId,
      },
      select: {
        id: true,
        status: true,
        participant: {
          select: {
            userId: true,
            campaignId: true,
            status: true,
          },
        },
      },
    })

    if (!participantTask) {
      console.log("Participant task not found for ID:", participantTaskId)
      return {
        success: false,
        message: "Task not found.",
        error: "TASK_NOT_FOUND",
      }
    }

    if (participantTask.participant.userId !== userId) {
      console.log("Unauthorized task toggle attempt by user:", userId, "for participantTaskId:", participantTaskId)
      return {
        success: false,
        message: "You cannot update this task.",
        error: "UNAUTHORIZED_TASK",
      }
    }

    const newStatus: ParticipantTaskStatus = participantTask.status === "COMPLETED" ? "PENDING" : "COMPLETED"
    
    await prisma.campaignParticipantTask.update({
      where: {
        id: participantTask.id,
      },
      data: {
        status: newStatus,
        completedAt:
          newStatus === "COMPLETED" ? new Date() : null,
      },
    })

    revalidatePath(
      `/dashboard/campaign/joined/${campaignId}`
    )

    return {
      success: true,
      message: "Task status updated.",
      error: null,
    }
  } catch(error) {
    console.error("Failed to toggle task status:", error)

    return {
      success: false,
      message: "We couldn't update the task. Please try again.",
      error: "TOGGLE_TASK_FAILED",
    }
  }
}