import { getCreatedCampaigns } from "@/features/dashboard/actions/get-created-campaigns";
import CreatedCampaignsList from "@/features/dashboard/components/created-campaigns-list";

const CreatedCampaignsPage = async () => {
  const result = await getCreatedCampaigns();
  
  return (
    <div className="space-y-8 p-6 md:p-8">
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
        success={result.success}
      />
    </div>
  );
};

export default CreatedCampaignsPage;
