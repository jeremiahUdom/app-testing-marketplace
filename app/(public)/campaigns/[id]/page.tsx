import Link from "next/link"
import {
  ArrowLeft,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { notFound } from "next/navigation"
import { getCampaignById } from "@/features/campaigns/actions/get-campaign-by-id"
import JoinCampaignForm from "@/features/campaigns/components/join-campaign-form"
import CampaignDetailsError from "@/features/campaigns/components/campaign-details-error"
import CampaignOverview from "@/features/campaigns/components/campaign-overview"
import CampaignInstructions from "@/features/campaigns/components/campaign-instructions"

type CampaignDetailsPageProps = {
  params: Promise<{ id: string }>
}

const CampaignDetailsPage = async ({
  params,
}: CampaignDetailsPageProps) => {
  const { id } = await params

  const result = await getCampaignById(id)

  if (!result.success) {
    if (
      result.message === "Invalid campaign ID." ||
      result.message === "Campaign not found."
    ) {
      notFound()
    }

    return <CampaignDetailsError campaignId={id} />
  }

  const campaign = result.campaign

  return (
    <main className="w-full max-w-6xl mx-auto my-0 flex-1 py-8 sm:py-12 lg:py-16">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to campaigns
      </Link>

      {campaign.isDemo && (
        <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3">
          <p className="text-sm font-medium text-foreground">
            Demo campaign
          </p>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            This is a sample campaign created to demonstrate how the platform works.
            You can explore its details and participate, but it is not a real testing opportunity.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <CampaignOverview
          appName={campaign.appName}
          appIconUrl={campaign.appIconUrl}
          description={campaign.description}
          label="App"
        />

        <aside className="lg:sticky lg:top-6">
          <Card className="border-primary/20 bg-primary/3 py-0 shadow-sm">
            <CardContent className="p-5 sm:p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Play className="size-4 fill-current" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-foreground">Ready to test?</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Join this campaign to access the Google Play testing link and begin testing the app.
              </p>
              <div className="mt-6 grid gap-2">
                {campaign.isOwner ? (
                  <Link href={`/dashboard/created-campaigns/${campaign.id}`}>
                    <Button size="lg" className="w-full">
                      Manage campaign
                    </Button>
                  </Link>
                ) : campaign.hasJoined ? (
                  <Link href={`/dashboard/joined-campaigns/${campaign.id}`}>
                    <Button size="lg" className="w-full">
                      View campaign
                    </Button>
                  </Link>
                ) : (
                  <JoinCampaignForm campaignId={campaign.id} />
                )}
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
      
      <CampaignInstructions instructions={campaign.instructions} />
    </main>
  )
}

export default CampaignDetailsPage