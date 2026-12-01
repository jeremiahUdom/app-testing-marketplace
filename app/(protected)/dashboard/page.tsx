
import { getDashboardCampaigns } from "@/features/dashboard/actions/get-dashboard-campaigns";
import DashboardOverview from "@/features/dashboard/components/dashboard-overview";

const DashboardPage = async () => {
  const result = await getDashboardCampaigns();

  return (
    <DashboardOverview
      campaigns={result.campaigns}
      success={result.success}
    />
  );
};

export default DashboardPage;
