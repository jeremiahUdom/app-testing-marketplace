"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { updateCampaignStatus } from "@/features/dashboard/actions/update-campaign-status"
import { Power } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type CreatedCampaignManageTabProps = {
  campaignId: string
  status: "open" | "closed"
}

const CreatedCampaignManageTab = ({
  campaignId,
  status,
}: CreatedCampaignManageTabProps) => {
  const router = useRouter()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleStatusChange = async () => {
    setIsPending(true)
    setError(null)

    const newStatus = status === "open" ? "closed" : "open"

    const result = await updateCampaignStatus(campaignId, newStatus)

    setIsPending(false)

    if (!result.success) {
      setError(result.message)
      return
    }

    setIsDialogOpen(false)
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Edit campaign</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Update your app details, testing instructions, and contact
              information.
            </p>
          </div>

          <Button render={<Link href={`/dashboard/created-campaigns/${campaignId}/edit`} />} nativeButton={false}>
            <Pencil className="mr-2 size-4" />
            Edit campaign
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">
              {status === "open" ? "Close campaign" : "Reopen campaign"}
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              {status === "open"
                ? "Prevent new testers from joining this campaign. Existing testers will retain access."
                : "Allow new testers to join this campaign again."}
            </p>
          </div>

          <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <AlertDialogTrigger
              render={
                <Button
                  variant={status === "open" ? "destructive" : "default"}
                  disabled={isPending}
                />
              }
            >
              <Power className="mr-2 size-4" />
              {status === "open" ? "Close campaign" : "Reopen campaign"}
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {status === "open" ? "Close this campaign?" : "Reopen this campaign?"}
                </AlertDialogTitle>

                <AlertDialogDescription>
                  {status === "open"
                    ? "New testers will no longer be able to join this campaign. Existing testers will retain access to the campaign and testing link."
                    : "This campaign will become available for new testers to join again."}
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction
                  onClick={handleStatusChange}
                  disabled={isPending}
                  className={
                    status === "open"
                      ? "bg-destructive text-white hover:bg-destructive/90"
                      : ""
                  }
                >
                  {isPending ? "Updating..." : "Confirm"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {error && (
          <p className="mt-3 text-sm text-destructive">{error}</p>
        )}
      </div>
    </div>
  )
}

export default CreatedCampaignManageTab