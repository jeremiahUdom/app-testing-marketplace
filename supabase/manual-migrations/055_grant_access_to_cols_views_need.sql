GRANT SELECT (
  id,
  app_name,
  app_icon_url,
  description,
  instructions,
  created_at,
  is_demo
)
ON public.campaigns
TO anon, authenticated;