"use client";

import { useMemo, useState, useTransition } from "react";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

import { getCreatedCampaigns } from "@/features/dashboard/actions/get-created-campaigns";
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
  success: boolean;
};

const CreatedCampaignsList = ({
  campaigns: initialCampaigns,
  success: initialSuccess,
}: CreatedCampaignsListProps) => {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [success, setSuccess] = useState(initialSuccess);
  const [status, setStatus] = useState<"all" | "open" | "closed">("all");
  const [isPending, startTransition] = useTransition();

  const filteredCampaigns = useMemo(() => {
    if (status === "all") return campaigns;

    return campaigns.filter(
      (campaign) => campaign.campaign_status === status
    );
  }, [campaigns, status]);

  const handleRetry = () => {
    startTransition(async () => {
      const result = await getCreatedCampaigns();

      setSuccess(result.success);

      if (result.success) {
        setCampaigns(result.campaigns);
      }
    });
  };

  if (!success) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="size-4" />

        <AlertTitle>Unable to load created campaigns</AlertTitle>

        <AlertDescription className="flex flex-col items-start gap-3">
          <p>
            Something went wrong while fetching your created campaigns.
            Please try again.
          </p>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRetry}
            disabled={isPending}
          >
            {isPending ? "Retrying..." : "Try again"}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      <Tabs
        value={status}
        onValueChange={(value) => setStatus(value as typeof status)}
      >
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