
-- Migration: allow_rejoining_left_campaigns
-- Description:
-- Allows users who previously left an open campaign to rejoin.
-- Existing completed and joined memberships remain unchanged.

CREATE OR REPLACE FUNCTION public.join_campaign(p_campaign_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_user_id uuid;
    v_owner_id uuid;
    v_status public.campaign_status;
    v_rows integer;
BEGIN
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Authentication required.';
    END IF;

    SELECT c.owner_id, c.status
    INTO v_owner_id, v_status
    FROM public.campaigns AS c
    WHERE c.id = p_campaign_id
    FOR SHARE;

    IF NOT FOUND OR v_status <> 'open'::public.campaign_status THEN
        RAISE EXCEPTION 'Campaign is unavailable.';
    END IF;

    IF v_owner_id = v_user_id THEN
        RAISE EXCEPTION 'You cannot join your own campaign.';
    END IF;

    INSERT INTO public.campaign_members (campaign_id, user_id)
    VALUES (p_campaign_id, v_user_id)
    ON CONFLICT (campaign_id, user_id)
    DO UPDATE
    SET participation_status = 'joined'::public.participation_status
    WHERE campaign_members.participation_status = 'left'::public.participation_status;

    GET DIAGNOSTICS v_rows = ROW_COUNT;
    RETURN v_rows > 0;
END;
$function$;

-- Restrict execution to authenticated users.
REVOKE ALL ON FUNCTION public.join_campaign(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.join_campaign(uuid) FROM anon;

GRANT EXECUTE ON FUNCTION public.join_campaign(uuid) TO authenticated;
