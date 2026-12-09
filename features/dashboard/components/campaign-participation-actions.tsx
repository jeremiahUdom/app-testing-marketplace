
"use client"

import { useActionState, useState } from "react"
import { CheckCircle2, Loader2, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { updateCampaignParticipation } from "../actions/update-campaign-participation"
import { joinCampaign } from "@/features/campaigns/actions/join-campaign"
import type { JoinCampaignState } from "@/features/campaigns/types/join-campaign-state"

type CampaignParticipationActionsProps = {
  campaignId: string
  initialStatus: "joined" | "completed" | "left"
  campaignStatus: "open" | "closed"
}

const CampaignParticipationActions = ({
  campaignId,
  initialStatus,
  campaignStatus,
}: CampaignParticipationActionsProps) => {
  const [statusOverride, setStatusOverride] = useState<
    "joined" | "completed" | "left" | null
  >(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLeaveDialogOpen, setIsLeaveDialogOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const joinAction = joinCampaign.bind(null, campaignId)

  const initialJoinState: JoinCampaignState = {
    success: false,
    message: "",
  }

  const [joinState, joinFormAction, isJoining] = useActionState(
    joinAction,
    initialJoinState
  )

  const status =
    statusOverride ??
    (joinState.success && !joinState.alreadyJoined
      ? "joined"
      : initialStatus)

  const updateStatus = async (newStatus: "completed" | "left") => {
    setIsLoading(true)
    setError(null)

    let failed = false

    try {
      const result = await updateCampaignParticipation(
        campaignId,
        newStatus,
      )

      if (result.success) {
        setStatusOverride(newStatus)
        setIsLeaveDialogOpen(false)
      } else {
        setError(result.message)
        failed = true
      }
    } catch {
      failed = true
      setError("Something went wrong. Please try again.")
    }

    if (failed) {
      setIsLoading(false)
      return
    }

    setIsLoading(false)
  }

  if (status === "completed") {
    return (
      <div className="rounded-xl border border-border bg-muted/40 p-5">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="size-5 text-primary" />
          <div>
            <h2 className="font-semibold text-foreground">
              Testing completed
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You have marked your participation in this campaign as completed.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (status === "left") {
    return (
      <section className="rounded-2xl border border-border bg-card px-5 py-7 sm:px-8 sm:py-9">
        <h2 className="font-semibold text-foreground">
          You have left this campaign
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          You are no longer participating in this campaign.
        </p>

        {campaignStatus === "open" ? (
          <form action={joinFormAction} className="mt-6">
            <Button size="lg" type="submit" disabled={isJoining}>
              {isJoining ? "Rejoining..." : "Rejoin campaign"}
            </Button>
          </form>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            This campaign is closed, so you cannot rejoin.
          </p>
        )}

        {joinState.message && (
          <p
            role={joinState.success ? "status" : "alert"}
            className="mt-3 text-sm text-muted-foreground"
          >
            {joinState.message}
          </p>
        )}
      </section>
    )
  }

  return (
    <>
      <section className="rounded-2xl border border-border bg-card px-5 py-7 sm:px-8 sm:py-9">
        <h2 className="text-lg font-semibold text-foreground">
          Your participation
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Once you have finished testing, mark your participation as completed.
        </p>

        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => updateStatus("completed")}
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
            Mark as completed
          </Button>

          <Button
            size="lg"
            variant="destructive"
            onClick={() => setIsLeaveDialogOpen(true)}
            disabled={isLoading}
          >
            Leave campaign
          </Button>
        </div>
      </section>

      <AlertDialog
        open={isLeaveDialogOpen}
        onOpenChange={setIsLeaveDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave this campaign?</AlertDialogTitle>
            <AlertDialogDescription>
              You will no longer be participating in this campaign. You can
              still view its details, but this action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => updateStatus("left")}
              disabled={isLoading}
              variant="destructive"
            >
              {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
              Leave campaign
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export default CampaignParticipationActions
