import { getJoinedCampaigns } from "@/features/dashboard/actions/get-joined-campaigns";
import JoinedCampaignsList from "@/features/dashboard/components/joined-campaigns-list";

const JoinedCampaignsPage = async () => {
  const result = await getJoinedCampaigns();
  
  return (
    <div className="space-y-8 p-6 md:p-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Joined Campaigns
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage the campaigns you&apos;ve joined.
          </p>
        </div>
      </div>

      <JoinedCampaignsList
        campaigns={result.campaigns}
        success={result.success}
      />
    </div>
  );
};

export default JoinedCampaignsPage;
