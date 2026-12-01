"use client";

import { useMemo, useState, useTransition } from "react";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { getJoinedCampaigns } from "@/features/dashboard/actions/get-joined-campaigns";
import JoinedCampaignsTable from "./joined-campaigns-table";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

type Campaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  participation_status: "joined" | "completed" | "left";
};

type JoinedCampaignsListProps = {
  campaigns: Campaign[];
  success: boolean;
};

const JoinedCampaignsList = ({
  campaigns: initialCampaigns,
  success: initialSuccess,
}: JoinedCampaignsListProps) => {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [success, setSuccess] = useState(initialSuccess);
  const [status, setStatus] = useState<
    "all" | "joined" | "completed" | "left"
  >("all");
  const [isPending, startTransition] = useTransition();

  const filteredCampaigns = useMemo(() => {
    if (status === "all") return campaigns;

    return campaigns.filter(
      (campaign) => campaign.participation_status === status
    );
  }, [campaigns, status]);

  const handleRetry = () => {
    startTransition(async () => {
      const result = await getJoinedCampaigns();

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

        <AlertTitle>Unable to load joined campaigns</AlertTitle>

        <AlertDescription className="flex flex-col items-start gap-3">
          <p>
            Something went wrong while fetching your joined campaigns.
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
        onValueChange={(value) =>
          setStatus(value as typeof status)
        }
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="joined">Joined</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="left">Left</TabsTrigger>
        </TabsList>
      </Tabs>

      <JoinedCampaignsTable
        campaigns={filteredCampaigns}
        emptyMessage={
          status === "all"
            ? "You haven't joined any campaigns yet."
            : `You don't have any ${status} campaigns.`
        }
      />
    </div>
  );
};

export default JoinedCampaignsList;