
-- Migration: create_paginated_created_campaigns_rpc
-- Description:
-- Returns a paginated list of campaigns owned by the authenticated user.
-- Supports filtering by campaign status and includes the total matching count.
-- Only currently participating testers are included in each campaign's count.

CREATE OR REPLACE FUNCTION public.get_created_campaigns(
  p_status text DEFAULT 'all',
  p_page integer DEFAULT 1,
  p_page_size integer DEFAULT 10
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_page integer;
  v_page_size integer;
  v_offset bigint;
  v_total_count bigint;
  v_campaigns jsonb;
BEGIN
  -- Ensure the caller is authenticated.
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  -- Validate the requested status.
  IF COALESCE(p_status, '') NOT IN ('all', 'open', 'closed') THEN
    RAISE EXCEPTION 'Invalid campaign status';
  END IF;

  -- Normalize pagination parameters.
  v_page := GREATEST(COALESCE(p_page, 1), 1);
  v_page_size := LEAST(GREATEST(COALESCE(p_page_size, 10), 1), 50);
  v_offset := (v_page::bigint - 1) * v_page_size::bigint;

  -- Count all campaigns matching the owner and status filter.
  SELECT COUNT(*)
  INTO v_total_count
  FROM public.campaigns AS c
  WHERE c.owner_id = auth.uid()
    AND (p_status = 'all' OR c.status = p_status);

  -- Fetch only the requested page.
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'campaign_id', campaign_data.id,
        'app_name', campaign_data.app_name,
        'app_icon_url', campaign_data.app_icon_url,
        'campaign_status', campaign_data.status,
        'tester_count', campaign_data.tester_count
      )
      ORDER BY campaign_data.created_at DESC, campaign_data.id DESC
    ),
    '[]'::jsonb
  )
  INTO v_campaigns
  FROM (
    SELECT
      c.id,
      c.app_name,
      c.app_icon_url,
      c.status,
      c.created_at,
      (
        SELECT COUNT(*)
        FROM public.campaign_members AS cm
        WHERE cm.campaign_id = c.id
          AND cm.participation_status = 'joined'
      ) AS tester_count
    FROM public.campaigns AS c
    WHERE c.owner_id = auth.uid()
      AND (p_status = 'all' OR c.status = p_status)
    ORDER BY c.created_at DESC, c.id DESC
    LIMIT v_page_size
    OFFSET v_offset
  ) AS campaign_data;

  -- Return the page data and total matching count.
  RETURN jsonb_build_object(
    'campaigns', v_campaigns,
    'total_count', v_total_count
  );
END;
$$;

-- Restrict execution to authenticated users.
REVOKE ALL ON FUNCTION public.get_created_campaigns(text, integer, integer)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.get_created_campaigns(text, integer, integer)
TO authenticated;
