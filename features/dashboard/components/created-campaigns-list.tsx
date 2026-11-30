
"use client";

import { useMemo, useState } from "react";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import CreatedCampaignsTable from "./created-campaigns-table";

type Campaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  tester_count: number;
};

type CreatedCampaignsListProps = {
  campaigns: Campaign[];
};

const CreatedCampaignsList = ({
  campaigns,
}: CreatedCampaignsListProps) => {
  const [status, setStatus] = useState<"all" | "open" | "closed">("all");

  const filteredCampaigns = useMemo(() => {
    if (status === "all") return campaigns;

    return campaigns.filter(
      (campaign) => campaign.campaign_status === status
    );
  }, [campaigns, status]);

  return (
    <div className="space-y-4">
      <Tabs value={status} onValueChange={(value) => setStatus(value as typeof status)}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
        </TabsList>
      </Tabs>

      <CreatedCampaignsTable
        campaigns={filteredCampaigns}
        emptyMessage={
          status === "all"
            ? "You haven't created any campaigns yet."
            : `You don't have any ${status} campaigns.`
        }
      />
    </div>
  );
};

export default CreatedCampaignsList;
