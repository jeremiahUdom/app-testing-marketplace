create policy "Authenticated users can create campaigns"
on public.campaigns
for insert
to authenticated
with check (
    auth.uid() = owner_id
);