begin;

create or replace function public.join_campaign(
    p_campaign_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_user_id uuid;
    v_owner_id uuid;
    v_status text;
    v_rows integer;
begin
    -- Identify the authenticated user.
    v_user_id := auth.uid();

    if v_user_id is null then
        raise exception 'Authentication required.';
    end if;

    -- Fetch and lock the campaign while validating it.
    select
        c.owner_id,
        c.status
    into
        v_owner_id,
        v_status
    from public.campaigns as c
    where c.id = p_campaign_id
    for share;

    if not found or v_status <> 'open' then
        raise exception 'Campaign is unavailable.';
    end if;

    -- Prevent campaign owners from joining their own campaigns.
    if v_owner_id = v_user_id then
        raise exception 'You cannot join your own campaign.';
    end if;

    -- Insert membership, ignoring duplicate attempts.
    insert into public.campaign_members (
        campaign_id,
        user_id
    )
    values (
        p_campaign_id,
        v_user_id
    )
    on conflict (campaign_id, user_id) do nothing;

    get diagnostics v_rows = row_count;

    -- True means newly joined; false means already a member.
    return v_rows > 0;
end;
$$;

-- Restrict execution to authenticated users.
revoke all on function public.join_campaign(uuid)
from public, anon;

grant execute on function public.join_campaign(uuid)
to authenticated;

commit;