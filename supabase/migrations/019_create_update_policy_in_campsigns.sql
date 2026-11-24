create policy "Owners can update their campaigns"
on public.campaigns
for update
to authenticated
using (
    auth.uid() = owner_id
);