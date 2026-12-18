CREATE OR REPLACE VIEW public.public_campaigns AS
SELECT
  id,
  app_name,
  app_icon_url,
  description,
  created_at,
  is_demo
FROM public.campaigns
WHERE status = 'open'::public.campaign_status;


CREATE OR REPLACE VIEW public.public_campaign_details AS
SELECT
  id,
  app_name,
  app_icon_url,
  description,
  instructions,
  created_at,
  is_demo
FROM public.campaigns
WHERE status = 'open'::public.campaign_status;