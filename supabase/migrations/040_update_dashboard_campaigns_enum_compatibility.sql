-- Migration: update_dashboard_campaigns_enum_compatibility
-- Description:
-- Updates get_dashboard_campaigns to work with enum status columns
-- while preserving its existing text-based return contract.

CREATE OR REPLACE FUNCTION public.get_dashboard_campaigns()
RETURNS TABLE (
    campaign_id uuid,
    relationship text,
    app_name text,
    app_icon_url text,
    campaign_status text,
    participation_status text,
    tester_count bigint
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
    SELECT
        c.id AS campaign_id,
        CASE
            WHEN c.owner_id = auth.uid() THEN 'created'
            ELSE 'joined'
        END AS relationship,
        c.app_name,
        c.app_icon_url,
        c.status::text AS campaign_status,
        CASE
            WHEN c.owner_id <> auth.uid()
            THEN cm.participation_status::text
            ELSE NULL
        END AS participation_status,
        CASE
            WHEN c.owner_id = auth.uid() THEN (
                SELECT COUNT(*)
                FROM public.campaign_members AS members
                WHERE members.campaign_id = c.id
                  AND members.participation_status =
                      'joined'::public.participation_status
            )
            ELSE NULL
        END AS tester_count
    FROM public.campaigns AS c
    LEFT JOIN public.campaign_members AS cm
        ON cm.campaign_id = c.id
       AND cm.user_id = auth.uid()
    WHERE auth.uid() IS NOT NULL
      AND (
          c.owner_id = auth.uid()
          OR cm.user_id = auth.uid()
      );
$function$;

GRANT EXECUTE ON FUNCTION public.get_dashboard_campaigns()
TO authenticated;