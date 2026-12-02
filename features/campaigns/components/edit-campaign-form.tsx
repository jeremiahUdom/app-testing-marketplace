
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import CampaignForm from "@/features/campaigns/components/campaign-form"
import CampaignCreationFeedback from "@/features/campaigns/components/campaign-creation-feedback"

import { updateCampaign } from "@/features/campaigns/actions/update-campaign"
import type { CreateCampaignInput } from "@/features/campaigns/schema/campaign-schema"

type EditCampaignFormProps = {
  campaignId: string
  appName: string
  appIconUrl: string | null
  description: string
  instructions: string[] | null
  testingLink: string
  contactEmail: string
}

const EditCampaignForm = ({
  campaignId,
  appName,
  appIconUrl,
  description,
  instructions,
  testingLink,
  contactEmail,
}: EditCampaignFormProps) => {
  const router = useRouter()

  const [feedback, setFeedback] = useState<{
    type: "success" | "warning" | "error"
    message: string
  } | null>(null)

  const defaultValues: CreateCampaignInput = {
    appName,
    appIcon: null,
    description,
    instructions: instructions ?? [""],
    testingLink,
    contactEmail,
  }

  const handleSubmit = async (
    data: CreateCampaignInput,
    removeExistingIcon: boolean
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

    const result = await updateCampaign(
      campaignId,
      formData,
      removeExistingIcon
    )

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

    router.push(`/dashboard/created-campaigns/${campaignId}`)
  }

  return (
    <>
      {feedback && (
        <CampaignCreationFeedback
          type={feedback.type}
          message={feedback.message}
        />
      )}

      <CampaignForm
        defaultValues={defaultValues}
        existingIconUrl={appIconUrl}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    </>
  )
}

export default EditCampaignForm
