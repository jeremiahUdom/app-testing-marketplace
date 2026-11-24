"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { createCampaignSchema } from "../schema/campaign-schema";
import z from "zod"

export const createCampaign = async (formData: FormData) => {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      success: false,
      message: "You must be logged in to create a campaign.",
    };
  }

  const parsedData = createCampaignSchema.safeParse({
    appName: formData.get("appName"),
    appIcon: formData.get("appIcon") ?? null,
    description: formData.get("description"),
    instructions: formData.getAll("instructions"),
    testingLink: formData.get("testingLink"),
    contactEmail: formData.get("contactEmail"),
  });

  if (!parsedData.success) {
    const errors = z.treeifyError(parsedData.error).errors
    return {
      success: false,
      message: "Please check your campaign details and try again.",
      errors,   
    };
  }

  const campaignData = parsedData.data;

  const { data: campaign, error: insertError } = await supabase
  .from("campaigns")
  .insert({
    owner_id: user.id,
    app_name: campaignData.appName,
    description: campaignData.description,
    instructions: campaignData.instructions,
    testing_link: campaignData.testingLink,
    contact_email: campaignData.contactEmail,
    app_icon_url: null,
  })
  .select("id")
  .single();

  if (insertError) {
    console.error("Campaign creation failed:", insertError.message);

    return {
      success: false,
      message: "Unable to create your campaign. Please try again.",
    };
  }

  let warning: string | undefined;
  if (campaignData.appIcon) {
    const filePath = `${campaign.id}/icon.png`;

    const { error: uploadError } = await supabase.storage
      .from("campaign-icons")
      .upload(filePath, campaignData.appIcon, {
        contentType: campaignData.appIcon.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Campaign icon upload failed:", uploadError.message);
      warning = "Your campaign was created, but its icon could not be uploaded.";
    } else {
      // We'll save the public URL next.
      const { data: publicUrlData } = supabase.storage
        .from("campaign-icons")
        .getPublicUrl(filePath);

      const publicUrl = publicUrlData.publicUrl;
      
      const { error: updateError } = await supabase
        .from("campaigns")
        .update({ app_icon_url: publicUrl })
        .eq("id", campaign.id);

      if (updateError) {
        console.error("Failed to save campaign icon URL:", updateError.message);
        warning = "Your campaign was created, but its icon could not be saved.";
      }
    }
  }

  return {
    success: true,
    message: "Campaign created successfully.",
    campaignId: campaign.id,
    warning,
  };
}