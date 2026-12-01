-- Migration: include_all_membership_statuses_in_joined_campaigns
-- Description:
-- Updates get_joined_campaigns to return all campaign memberships,
-- regardless of participation status.

CREATE OR REPLACE FUNCTION public.get_joined_campaigns()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
    SELECT COALESCE(
        jsonb_agg(
            jsonb_build_object(
                'campaign_id', c.id,
                'app_name', c.app_name,
                'app_icon_url', c.app_icon_url,
                'campaign_status', c.status,
                'participation_status', cm.participation_status
            )
            ORDER BY cm.joined_at DESC, c.id DESC
        ),
        '[]'::jsonb
    )
    FROM public.campaign_members AS cm
    INNER JOIN public.campaigns AS c
        ON c.id = cm.campaign_id
    WHERE cm.user_id = auth.uid();
$function$;