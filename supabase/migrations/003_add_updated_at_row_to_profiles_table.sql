alter table public.profiles
add column updated_at timestamptz not null default now();