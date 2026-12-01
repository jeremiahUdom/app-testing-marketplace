-- Migration: create_update_campaign_participation
-- Description:
-- Allows authenticated users to mark their own campaign participation
-- as completed or left. Only joined memberships can be updated.

CREATE OR REPLACE FUNCTION public.update_campaign_participation(
    p_campaign_id uuid,
    p_status public.participation_status
)
RETURNS public.participation_status
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    updated_status public.participation_status;
BEGIN
    -- Ensure the requested status is allowed.
    IF p_status NOT IN (
        'completed'::public.participation_status,
        'left'::public.participation_status
    ) THEN
        RAISE EXCEPTION 'Invalid participation status.';
    END IF;

    -- Update only the authenticated user's active membership.
    UPDATE public.campaign_members
    SET participation_status = p_status
    WHERE campaign_id = p_campaign_id
      AND user_id = (SELECT auth.uid())
      AND participation_status = 'joined'::public.participation_status
    RETURNING participation_status INTO updated_status;

    IF updated_status IS NULL THEN
        RAISE EXCEPTION 'Unable to update campaign participation.';
    END IF;

    RETURN updated_status;
END;
$function$;

-- Restrict execution to authenticated users.
REVOKE ALL ON FUNCTION public.update_campaign_participation(uuid, public.participation_status)
FROM PUBLIC;

REVOKE ALL ON FUNCTION public.update_campaign_participation(uuid, public.participation_status)
FROM anon;

GRANT EXECUTE ON FUNCTION public.update_campaign_participation(uuid, public.participation_status)
TO authenticated;