-- Migration: enable_security_invoker_on_public_campaign_views
-- Description:
-- Makes public campaign views enforce the querying user's
-- permissions and RLS policies on underlying tables.

ALTER VIEW public.public_campaigns
SET (security_invoker = true);

ALTER VIEW public.public_campaign_details
SET (security_invoker = true);