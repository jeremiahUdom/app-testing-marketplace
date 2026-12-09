create policy "Users can view their own campaigns"
on public.campaigns
for select
to authenticated
using (
    auth.uid() = owner_id
);