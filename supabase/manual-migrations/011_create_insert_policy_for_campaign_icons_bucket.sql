create policy "Users can upload icons for their own campaigns"
on storage.objects
for insert
to authenticated
with check (
    bucket_id = 'campaign-icons'
    and exists (
        select 1
        from public.campaigns
        where campaigns.id::text = (storage.foldername(name))[1]
        and campaigns.owner_id = auth.uid()
    )
);