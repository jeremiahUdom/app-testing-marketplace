
import { notFound } from "next/navigation"
import { getCreatedCampaignDetails } from "@/features/dashboard/actions/get-created-campaign-details"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CreatedCampaignDetailsTab from "@/features/dashboard/components/created-campaign-details-tab"
import CreatedCampaignTestersTab from "@/features/dashboard/components/created-campaign-testers-tab"
import CreatedCampaignManageTab from "@/features/dashboard/components/created-campaign-manage-tab"

type CreatedCampaignDetailsPageProps = {
  params: Promise<{ id: string }>
}

const CreatedCampaignDetailsPage = async ({
  params,
}: CreatedCampaignDetailsPageProps) => {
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
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col p-6 md:p-8">
      <div className="mb-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">
          Campaign management
        </p>
        <h1 className="text-2xl font-bold text-foreground">
          Manage campaign
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your campaign and the testers participating in it.
        </p>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="testers">Testers</TabsTrigger>
          <TabsTrigger value="manage">Manage</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-6">
          <CreatedCampaignDetailsTab
            appName={campaign.app_name}
            appIconUrl={campaign.app_icon_url}
            description={campaign.description}
            instructions={campaign.instructions}
            testingLink={campaign.testing_link}
            contactEmail={campaign.contact_email}
          />
        </TabsContent>

        <TabsContent value="testers" className="mt-6">
          <CreatedCampaignTestersTab campaignId={id} />
        </TabsContent>

        <TabsContent value="manage" className="mt-6">
          <CreatedCampaignManageTab
            campaignId={campaign.id}
            status={campaign.status}
          />
        </TabsContent>
      </Tabs>
    </main>
  )
}

export default CreatedCampaignDetailsPage
