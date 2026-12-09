-- Migration: convert_campaign_status_to_enum
-- Description:
-- Converts campaigns.status from text to public.campaign_status.
-- Removes dependent views, RLS policy, and redundant CHECK constraint.
-- The views and policy will be restored in a subsequent migration.

-- 1. Drop dependent views.
DROP VIEW public.public_campaign_details;
DROP VIEW public.public_campaigns;

-- 2. Drop the RLS policy referencing campaigns.status.
DROP POLICY "Anyone can view open campaigns"
ON public.campaigns;

-- 3. Drop the old text-based CHECK constraint.
ALTER TABLE public.campaigns
  DROP CONSTRAINT campaigns_status_check;

-- 4. Remove the existing default.
ALTER TABLE public.campaigns
  ALTER COLUMN status DROP DEFAULT;

-- 5. Convert the column to the enum.
ALTER TABLE public.campaigns
  ALTER COLUMN status TYPE public.campaign_status
  USING status::text::public.campaign_status;

-- 6. Restore the default using the enum type.
ALTER TABLE public.campaigns
  ALTER COLUMN status
  SET DEFAULT 'open'::public.campaign_status;