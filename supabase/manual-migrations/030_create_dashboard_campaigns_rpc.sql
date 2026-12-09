-- Migration: create_dashboard_campaigns_rpc

CREATE OR REPLACE FUNCTION public.get_dashboard_campaigns()
RETURNS TABLE (
    campaign_id uuid,
    relationship text,
    app_name text,
    app_icon_url text,
    description text,
    campaign_status text,
    created_at timestamptz,
    joined_at timestamptz,
    participation_status text,
    tester_count bigint
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT
        c.id AS campaign_id,

        CASE
            WHEN c.owner_id = auth.uid() THEN 'created'
            ELSE 'joined'
        END AS relationship,

        c.app_name,
        c.app_icon_url,
        c.description,
        c.status AS campaign_status,
        c.created_at,

        CASE
            WHEN c.owner_id <> auth.uid() THEN cm.joined_at
            ELSE NULL
        END AS joined_at,

        CASE
            WHEN c.owner_id <> auth.uid()
                THEN cm.participation_status
            ELSE NULL
        END AS participation_status,

        CASE
            WHEN c.owner_id = auth.uid() THEN (
                SELECT COUNT(*)
                FROM public.campaign_members AS members
                WHERE members.campaign_id = c.id
                AND members.participation_status = 'joined'
            )
            ELSE NULL
        END AS tester_count

    FROM public.campaigns AS c

    LEFT JOIN public.campaign_members AS cm
        ON cm.campaign_id = c.id
        AND cm.user_id = auth.uid()

    WHERE
        auth.uid() IS NOT NULL
        AND (
            c.owner_id = auth.uid()
            OR cm.user_id = auth.uid()
        );
$$;

-- Restrict execution to authenticated users.
REVOKE ALL ON FUNCTION public.get_dashboard_campaigns()
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.get_dashboard_campaigns()
TO authenticated;