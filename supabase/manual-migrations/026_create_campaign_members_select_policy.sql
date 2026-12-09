create policy "Users can view their own memberships"
on public.campaign_members
for select
to authenticated
using (
    auth.uid() = user_id
);