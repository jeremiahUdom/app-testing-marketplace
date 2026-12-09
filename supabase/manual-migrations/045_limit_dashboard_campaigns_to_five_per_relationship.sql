-- Migration: limit_dashboard_campaigns_to_five_per_relationship
-- Description:
-- Limits dashboard campaign rows to the latest five created and
-- latest five joined campaigns, while returning total counts for
-- both relationships.

DROP FUNCTION IF EXISTS public.get_dashboard_campaigns();

CREATE FUNCTION public.get_dashboard_campaigns()
RETURNS TABLE (
    campaign_id uuid,
    relationship text,
    app_name text,
    app_icon_url text,
    campaign_status text,
    participation_status text,
    tester_count bigint,
    total_created_count bigint,
    total_joined_count bigint
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
    WITH user_campaigns AS (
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
            END AS tester_count,
            CASE
                WHEN c.owner_id = auth.uid() THEN c.created_at
                ELSE cm.joined_at
            END AS sort_date
        FROM public.campaigns AS c
        LEFT JOIN public.campaign_members AS cm
            ON cm.campaign_id = c.id
           AND cm.user_id = auth.uid()
        WHERE auth.uid() IS NOT NULL
          AND (
              c.owner_id = auth.uid()
              OR cm.user_id = auth.uid()
          )
    ),
    ranked_campaigns AS (
        SELECT
            *,
            ROW_NUMBER() OVER (
                PARTITION BY relationship
                ORDER BY sort_date DESC, campaign_id DESC
            ) AS row_num
        FROM user_campaigns
    ),
    campaign_totals AS (
        SELECT
            COUNT(*) FILTER (
                WHERE relationship = 'created'
            ) AS total_created_count,
            COUNT(*) FILTER (
                WHERE relationship = 'joined'
            ) AS total_joined_count
        FROM user_campaigns
    )
    SELECT
        rc.campaign_id,
        rc.relationship,
        rc.app_name,
        rc.app_icon_url,
        rc.campaign_status,
        rc.participation_status,
        rc.tester_count,
        ct.total_created_count,
        ct.total_joined_count
    FROM ranked_campaigns AS rc
    CROSS JOIN campaign_totals AS ct
    WHERE rc.row_num <= 5
    ORDER BY
        CASE rc.relationship
            WHEN 'created' THEN 1
            ELSE 2
        END,
        rc.sort_date DESC,
        rc.campaign_id DESC;
$function$;

GRANT EXECUTE ON FUNCTION public.get_dashboard_campaigns()
TO authenticated;