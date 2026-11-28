
"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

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
      campaigns: [],
    };
  }

  return {
    success: true,
    campaigns: data ?? [],
  };
}
