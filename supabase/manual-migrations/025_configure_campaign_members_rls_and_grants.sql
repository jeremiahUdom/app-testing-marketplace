begin;

alter table public.campaign_members enable row level security;

revoke all on public.campaign_members from anon, authenticated;

grant select, insert on public.campaign_members to authenticated;

commit;