
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ChevronRight,
  FolderKanban,
  Users,
  AlertCircle,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import CreatedCampaignsTable from "@/features/dashboard/components/created-campaigns-table";
import JoinedCampaignsTable from "@/features/dashboard/components/joined-campaigns-table";
import { getDashboardCampaigns } from "@/features/dashboard/actions/get-dashboard-campaigns";

type Campaign = {
  relationship: "created" | "joined";
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  participation_status: "joined" | "completed" | "left" | null;
  tester_count: number | null;
  total_created_count: number;
  total_joined_count: number;
};

type DashboardOverviewProps = {
  campaigns: Campaign[];
  success: boolean;
};

const DashboardOverview = ({
  campaigns: initialCampaigns,
  success: initialSuccess,
}: DashboardOverviewProps) => {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [success, setSuccess] = useState(initialSuccess);
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(async () => {
      const result = await getDashboardCampaigns();

      setSuccess(result.success);

      if (result.success) {
        setCampaigns(result.campaigns);
      }
    });
  };

  if (!success) {
    return (
      <main className="space-y-8 p-6 md:p-8">
        <section>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back!
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s an overview of your campaigns.
          </p>
        </section>

        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Unable to load dashboard</AlertTitle>
          <AlertDescription className="flex flex-col items-start gap-3">
            <p>
              Something went wrong while fetching your campaigns.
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
      </main>
    );
  }

  const createdCampaigns = campaigns.filter(
    (campaign) => campaign.relationship === "created"
  );

  const joinedCampaigns = campaigns.filter(
    (campaign) => campaign.relationship === "joined"
  );

  return (
    <main className="space-y-8 p-6 md:p-8">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back!
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s an overview of your campaigns.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Created Campaigns</p>
              <p className="text-3xl font-semibold tracking-tight">
                {campaigns[0]?.total_created_count ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">
                Campaigns you&apos;ve published
              </p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <FolderKanban className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Joined Campaigns</p>
              <p className="text-3xl font-semibold tracking-tight">
                {campaigns[0]?.total_joined_count ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">
                Campaigns you&apos;re participating in
              </p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Users className="size-5" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="flex flex-col gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Created Campaigns</CardTitle>
            <Link
              href="/dashboard/campaigns?tab=created&filter=all"
              className="inline-flex items-center text-primary"
            >
              View all <ChevronRight className="ml-1 size-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <CreatedCampaignsTable campaigns={createdCampaigns} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Joined Campaigns</CardTitle>
            <Link
              href="/dashboard/campaigns?tab=joined&filter=all"
              className="inline-flex items-center text-primary"
            >
              View all <ChevronRight className="ml-1 size-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <JoinedCampaignsTable campaigns={joinedCampaigns} />
          </CardContent>
        </Card>
      </section>
    </main>
  );
};

export default DashboardOverview;
