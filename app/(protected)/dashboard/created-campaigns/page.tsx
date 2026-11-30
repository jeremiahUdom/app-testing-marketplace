import { getCreatedCampaigns } from "@/features/dashboard/actions/get-created-campaigns";
import CreatedCampaignsList from "@/features/dashboard/components/created-campaigns-list";

const CreatedCampaignsPage = async () => {
  const result = await getCreatedCampaigns();

  console.log(result)

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Created Campaigns
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage the campaigns you&apos;ve created.
          </p>
        </div>
      </div>

      <CreatedCampaignsList
        campaigns={result.campaigns}
      />
    </div>
  );
};

export default CreatedCampaignsPage;
