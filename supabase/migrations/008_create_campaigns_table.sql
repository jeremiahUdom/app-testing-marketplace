create table public.campaigns (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null references public.profiles (id) on delete cascade,
    app_name text not null check (
        char_length(trim(app_name)) > 0
    ),
    app_icon_url text not null,
    description text not null check (
        char_length(trim(description)) > 0
    ),
    instructions text[] not null check (
        cardinality(instructions) > 0
        and array_position(instructions, '') is null
    ),
    testing_link text not null,
    contact_email text not null,
    status text not null default 'open'
        check (status in ('open', 'closed')),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);