"use client"

import { useState } from "react"
import { AlertCircle } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { getCampaignById } from "@/features/campaigns/actions/get-campaign-by-id"

type CampaignDetailsErrorProps = {
  campaignId: string
}

const CampaignDetailsError = ({
  campaignId,
}: CampaignDetailsErrorProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("Unable to load this campaign.")

  const retry = async () => {
    setIsLoading(true)

    let failed = false
    let notFound = false

    try {
      const result = await getCampaignById(campaignId)

      if (result.success) {
        window.location.reload()
        return
      }

      if (result.message === "Campaign not found.") {
        notFound = true
      } else {
        failed = true
      }
    } catch {
      failed = true
    }

    if (notFound) {
      setMessage("This campaign could not be found.")
    } else if (failed) {
      setMessage("Unable to load this campaign. Please try again.")
    }

    setIsLoading(false)
  }

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <Alert variant="destructive" className="max-w-lg">
        <AlertCircle className="size-4" />
        <AlertTitle>Unable to load campaign</AlertTitle>
        <AlertDescription className="flex flex-col items-start gap-3">
          <p>{message}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={retry}
            disabled={isLoading}
          >
            {isLoading ? "Retrying..." : "Try again"}
          </Button>
        </AlertDescription>
      </Alert>
    </main>
  )
}

export default CampaignDetailsError