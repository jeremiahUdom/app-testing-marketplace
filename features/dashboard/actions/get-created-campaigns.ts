"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

type Campaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  tester_count: number;
};

export const getCreatedCampaigns = async () => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_created_campaigns");

  if (error) {
    console.error("Failed to fetch created campaigns:", error);

    return {
      success: false,
      campaigns: [] as Campaign[],
    };
  }

  const campaigns = data as Campaign[];

  return {
    success: true,
    campaigns,
  };
};