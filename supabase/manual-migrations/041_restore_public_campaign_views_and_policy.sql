-- Migration: restore_public_campaign_views_and_policy
-- Description:
-- Recreates public campaign views and restores the open-campaign
-- visibility policy using the campaign_status enum.

-- 1. Recreate the public campaigns listing view.
CREATE VIEW public.public_campaigns AS
SELECT
    id,
    app_name,
    app_icon_url,
    description,
    created_at
FROM public.campaigns
WHERE status = 'open'::public.campaign_status;

-- 2. Recreate the public campaign details view.
CREATE VIEW public.public_campaign_details AS
SELECT
    id,
    app_name,
    app_icon_url,
    description,
    instructions,
    created_at
FROM public.campaigns
WHERE status = 'open'::public.campaign_status;

-- 3. Restore SELECT permissions.
GRANT SELECT ON public.public_campaigns TO anon, authenticated;
GRANT SELECT ON public.public_campaign_details TO anon, authenticated;

-- 4. Restore the open-campaign visibility policy.
CREATE POLICY "Anyone can view open campaigns"
ON public.campaigns
FOR SELECT
TO anon, authenticated
USING (status = 'open'::public.campaign_status);