"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

type Campaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: "open" | "closed";
  participation_status: "joined" | "completed" | "left";
};

export const getJoinedCampaigns = async () => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.rpc("get_joined_campaigns");

  if (error) {
    console.error("Failed to fetch joined campaigns:", error);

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