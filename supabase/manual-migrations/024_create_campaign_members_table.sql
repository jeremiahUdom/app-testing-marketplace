create table public.campaign_members (
    id uuid primary key default gen_random_uuid(),

    campaign_id uuid not null
        references public.campaigns (id)
        on delete cascade,

    user_id uuid not null
        references public.profiles (id)
        on delete cascade,

    joined_at timestamptz not null default now(),

    constraint campaign_members_unique
        unique (campaign_id, user_id)
);