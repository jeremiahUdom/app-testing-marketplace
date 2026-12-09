-- Migration: simplify_created_campaigns_rpc_response
-- Description:
-- Returns all campaigns owned by the authenticated user as a JSON array.
-- Includes the count of currently participating testers for each campaign.

CREATE OR REPLACE FUNCTION public.get_created_campaigns()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'campaign_id', c.id,
        'app_name', c.app_name,
        'app_icon_url', c.app_icon_url,
        'campaign_status', c.status,
        'tester_count', (
          SELECT COUNT(*)
          FROM public.campaign_members AS cm
          WHERE cm.campaign_id = c.id
            AND cm.participation_status = 'joined'
        )
      )
      ORDER BY c.created_at DESC, c.id DESC
    ),
    '[]'::jsonb
  )
  FROM public.campaigns AS c
  WHERE c.owner_id = auth.uid()
    AND auth.uid() IS NOT NULL;
$$;