
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import CampaignForm from "@/features/campaigns/components/campaign-form"
import CampaignCreationFeedback from "@/features/campaigns/components/campaign-creation-feedback"
import { createCampaign } from "@/features/campaigns/actions/create-campaign"
import type { CreateCampaignInput } from "@/features/campaigns/schema/campaign-schema"

const defaultValues: CreateCampaignInput = {
  appName: "",
  appIcon: null,
  description: "",
  instructions: [""],
  testingLink: "",
  contactEmail: "",
}

const CreateCampaignPage = () => {
  const router = useRouter()

  const [feedback, setFeedback] = useState<{
    type: "success" | "warning" | "error"
    message: string
  } | null>(null)

  const handleSubmit = async (
    data: CreateCampaignInput,
    _removeExistingIcon: boolean
  ) => {
    setFeedback(null)

    const formData = new FormData()

    formData.append("appName", data.appName)
    formData.append("description", data.description)
    formData.append("testingLink", data.testingLink)
    formData.append("contactEmail", data.contactEmail)

    data.instructions.forEach((instruction) => {
      formData.append("instructions", instruction)
    })

    if (data.appIcon) {
      formData.append("appIcon", data.appIcon)
    }

    try {
      const result = await createCampaign(formData)

      if (!result.success) {
        setFeedback({
          type: "error",
          message: result.message,
        })
        return
      }

      if (result.warning) {
        setFeedback({
          type: "warning",
          message: result.warning,
        })
      } else {
        setFeedback({
          type: "success",
          message: result.message,
        })
      }

      router.push(`/dashboard/created-campaigns/${result.campaignId}`)
    } catch (error) {
      console.error("Campaign creation failed:", error)

      setFeedback({
        type: "error",
        message: "Something went wrong. Please try again.",
      })
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      {feedback && (
        <CampaignCreationFeedback
          type={feedback.type}
          message={feedback.message}
        />
      )}

      <div className="mb-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-primary">
          New campaign
        </p>

        <h1 className="text-2xl font-bold text-foreground">
          Create a campaign
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Give testers everything they need to try your app.
        </p>
      </div>

      <CampaignForm
        defaultValues={defaultValues}
        submitLabel="Create campaign"
        onSubmit={handleSubmit}
      />
    </main>
  )
}

export default CreateCampaignPage
