
import { getPublicCampaigns } from "@/features/campaigns/actions/get-public-campaigns"
import BrowseCampaignList from "@/features/campaigns/components/browse-campaign-list"

const page = async () => {
  const result = await getPublicCampaigns(1)

  return (
    <main className="flex w-full flex-1 flex-col gap-8 py-10 max-w-6xl mx-auto my-0 sm:py-16">
      <header className="max-w-2xl flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wider text-primary uppercase">
          Find your next test
        </p>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Browse Campaigns
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Discover apps looking for thoughtful testers and help developers improve their Google Play releases.
        </p>
      </header>

      {!result.success ? (
        <section>
          <p className="text-sm text-destructive">
            Unable to load campaigns. Please try again later.
          </p>
        </section>
      ) : (
        <BrowseCampaignList
          initialCampaigns={result.campaigns}
          totalPages={result.totalPages}
          initialSuccess={result.success}
          initialMessage={result.message}
        />
      )}
    </main>
  )
}

export default page
