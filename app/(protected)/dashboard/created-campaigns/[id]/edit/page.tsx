
import { notFound } from "next/navigation"
import { getCreatedCampaignDetails } from "@/features/dashboard/actions/get-created-campaign-details"
import EditCampaignForm from "@/features/campaigns/components/edit-campaign-form"

type EditCampaignPageProps = {
  params: Promise<{ id: string }>
}

const EditCampaignPage = async ({ params }: EditCampaignPageProps) => {
  const { id } = await params

  const result = await getCreatedCampaignDetails(id)

  if (!result.success) {
    if (
      result.message === "Invalid campaign ID." ||
      result.message === "Campaign not found."
    ) {
      notFound()
    }

    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <p className="text-sm text-destructive">
          Unable to load this campaign. Please try again later.
        </p>
      </main>
    )
  }

  const campaign = result.campaign

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-primary">
          Campaign management
        </p>

        <h1 className="text-2xl font-bold text-foreground">
          Edit campaign
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Update your app details, testing instructions, and contact information.
        </p>
      </div>

      <EditCampaignForm
        campaignId={campaign.id}
        appName={campaign.app_name}
        appIconUrl={campaign.app_icon_url}
        description={campaign.description}
        instructions={campaign.instructions}
        testingLink={campaign.testing_link}
        contactEmail={campaign.contact_email}
      />
    </main>
  )
}

export default EditCampaignPage
