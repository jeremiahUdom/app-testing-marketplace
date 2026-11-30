
import React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChevronRight,
  FolderKanban,
  Users,
} from "lucide-react";
import CreatedCampaignsTable from "@/features/dashboard/components/created-campaigns-table";
import JoinedCampaignsTable from "@/features/dashboard/components/joined-campaigns-table";
import { getDashboardCampaigns } from "@/features/dashboard/actions/get-dashboard-campaigns";
import Link from "next/link";

const page = async () => {
  const result = await getDashboardCampaigns();

  const rpcCreatedCampaigns = result.campaigns.filter(
    (campaign) => campaign.relationship === "created"
  );

  const rpcJoinedCampaigns = result.campaigns.filter(
    (campaign) => campaign.relationship === "joined"
  );

  return (
    <main className="space-y-8 p-6 md:p-8">
      {/* Welcome */}
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back!
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s an overview of your campaigns.
        </p>
      </section>

      {/* Overview cards */}

      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Created Campaigns
              </p>
              <p className="text-3xl font-semibold tracking-tight">{rpcCreatedCampaigns.length}</p>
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
              <p className="text-sm text-muted-foreground">
                Joined Campaigns
              </p>
              <p className="text-3xl font-semibold tracking-tight">{rpcJoinedCampaigns.length}</p>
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


      {/* Campaign tables */}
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
            <CreatedCampaignsTable campaigns={rpcCreatedCampaigns} />
          </CardContent>
        </Card>

        <JoinedCampaignsTable campaigns={rpcJoinedCampaigns} />
      </section>
    </main>
  );
};

export default page;
