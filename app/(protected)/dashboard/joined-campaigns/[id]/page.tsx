import { notFound } from "next/navigation"

import { getJoinedCampaignDetails } from "@/features/dashboard/actions/get-joined-campaign-details"
import CampaignOverview from "@/features/campaigns/components/campaign-overview"
import { ExternalLink, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import CampaignInstructions from "@/features/campaigns/components/campaign-instructions"
import CampaignParticipationActions from "@/features/dashboard/components/campaign-participation-actions"

type JoinedCampaignDetailsPageProps = {
  params: Promise<{ id: string }>
}

const JoinedCampaignDetailsPage = async ({
  params,
}: JoinedCampaignDetailsPageProps) => {
  const { id } = await params

  const result = await getJoinedCampaignDetails(id)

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
    <main className="mx-auto my-0 flex w-full max-w-6xl flex-1 flex-col space-y-6 p-6 md:p-8">
      {campaign.is_demo && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3">
          <p className="text-sm font-medium text-foreground">
            Demo campaign
          </p>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            This is a sample campaign created to demonstrate how the platform works.
            You can explore its details and participate, but it is not a real testing opportunity.
          </p>
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <CampaignOverview
          appName={campaign.app_name}
          appIconUrl={campaign.app_icon_url}
          description={campaign.description}
          label="Joined campaign"
        />

        <aside className="lg:sticky lg:top-6">
          <Card className="border-primary/20 bg-primary/3 py-0 shadow-sm">
            <CardContent className="p-5 sm:p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ExternalLink className="size-4" aria-hidden="true" />
              </div>

              <h2 className="mt-5 text-lg font-semibold text-foreground">
                Ready to test?
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Open the Google Play testing link to access the app and begin testing.
              </p>

              <div className="mt-6">
                <Button
                  render={
                    <Link
                      href={campaign.testing_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  size="lg"
                  className="w-full"
                  nativeButton={false}
                >
                  Open testing link
                  <ExternalLink className="ml-2 size-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <CampaignInstructions instructions={campaign.instructions} />

      <section className="rounded-2xl border border-border bg-card px-5 py-7 sm:px-8 sm:py-9">
        <div className="flex items-start gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Mail className="size-5" aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Developer contact
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Have questions or need help with testing? Contact the developer.
            </p>
            <a
              href={`mailto:${campaign.contact_email}`}
              className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {campaign.contact_email}
            </a>
          </div>
        </div>
      </section>

      <CampaignParticipationActions
        campaignId={campaign.campaign_id}
        initialStatus={campaign.participation_status}
        campaignStatus={campaign.campaign_status}
      />
    </main>
  )
}

export default JoinedCampaignDetailsPage