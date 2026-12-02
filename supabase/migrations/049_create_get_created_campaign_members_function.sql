-- Migration: create_get_created_campaign_members_function
-- Description:
-- Allows campaign owners to retrieve members of their campaigns.

CREATE OR REPLACE FUNCTION public.get_created_campaign_members(
    p_campaign_id uuid
)
RETURNS TABLE (
    user_id uuid,
    email text,
    joined_at timestamptz,
    participation_status public.participation_status
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_user_id uuid;
BEGIN
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM public.campaigns AS c
        WHERE c.id = p_campaign_id
          AND c.owner_id = v_user_id
    ) THEN
        RAISE EXCEPTION 'Campaign not found or access denied.';
    END IF;

    RETURN QUERY
    SELECT
        cm.user_id,
        p.email,
        cm.joined_at,
        cm.participation_status
    FROM public.campaign_members AS cm
    INNER JOIN public.profiles AS p
        ON p.id = cm.user_id
    WHERE cm.campaign_id = p_campaign_id
    ORDER BY cm.joined_at DESC;
END;
$function$;

GRANT EXECUTE
ON FUNCTION public.get_created_campaign_members(uuid)
TO authenticated;