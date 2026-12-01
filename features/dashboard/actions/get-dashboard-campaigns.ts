
"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

type DashboardCampaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  participation_status: "joined" | "completed" | "left" | null;
  relationship: "created" | "joined";
  tester_count: number | null;
  total_created_count: number;
  total_joined_count: number;
};

export const getDashboardCampaigns = async () => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc(
    "get_dashboard_campaigns"
  );

  if (error) {
    console.error("Failed to fetch dashboard campaigns:", error);

    return {
      success: false,
      campaigns: [] as DashboardCampaign[],
    };
  }

  return {
    success: true,
    campaigns: (data ?? []) as DashboardCampaign[],
  };
}
