-- 1. User profiles
create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    display_name text,
    email text not null,
    avatar_url text,
    created_at timestamptz not null default now()
);

-- 3. Campaign participants
create table public.campaign_participants (
    campaign_id uuid not null references public.campaigns (id) on delete cascade,
    user_id uuid not null references public.profiles (id) on delete cascade,
    joined_at timestamptz not null default now(),
    primary key (campaign_id, user_id)
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

alter table public.campaigns enable row level security;

alter table public.campaign_participants enable row level security;