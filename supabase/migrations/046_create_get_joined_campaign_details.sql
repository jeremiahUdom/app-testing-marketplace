
-- Migration: create_get_joined_campaign_details
-- Description:
-- Creates an RPC function for retrieving the full details of a
-- campaign that the authenticated user has joined.
-- Only users with an existing membership record can access the details.

CREATE OR REPLACE FUNCTION public.get_joined_campaign_details(
    p_campaign_id uuid
)
RETURNS TABLE (
    campaign_id uuid,
    app_name text,
    app_icon_url text,
    description text,
    instructions text[],
    testing_link text,
    contact_email text,
    campaign_status public.campaign_status,
    participation_status public.participation_status
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
    SELECT
        c.id AS campaign_id,
        c.app_name,
        c.app_icon_url,
        c.description,
        c.instructions,
        c.testing_link,
        c.contact_email,
        c.status AS campaign_status,
        cm.participation_status
    FROM public.campaign_members AS cm
    INNER JOIN public.campaigns AS c
        ON c.id = cm.campaign_id
    WHERE cm.campaign_id = p_campaign_id
      AND cm.user_id = (SELECT auth.uid());
$function$;

-- Restrict execution to authenticated users.
REVOKE ALL ON FUNCTION public.get_joined_campaign_details(uuid)
FROM PUBLIC;

REVOKE ALL ON FUNCTION public.get_joined_campaign_details(uuid)
FROM anon;

GRANT EXECUTE ON FUNCTION public.get_joined_campaign_details(uuid)
TO authenticated;
