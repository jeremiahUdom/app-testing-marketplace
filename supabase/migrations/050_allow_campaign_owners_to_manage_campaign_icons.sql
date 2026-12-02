-- Migration: allow_campaign_owners_to_manage_campaign_icons
-- Description:
-- Allows authenticated users to upload, view, update, and delete
-- Storage objects inside folders belonging to their own campaigns.

-- Allow campaign owners to upload icons.
CREATE POLICY "Campaign owners can upload their icons"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'campaign-icons'
    AND EXISTS (
        SELECT 1
        FROM public.campaigns
        WHERE campaigns.id::text = (storage.foldername(name))[1]
          AND campaigns.owner_id = (SELECT auth.uid())
    )
);

-- Allow campaign owners to access their icon objects for upsert operations.
CREATE POLICY "Campaign owners can view their icons"
ON storage.objects
FOR SELECT
TO authenticated
USING (
    bucket_id = 'campaign-icons'
    AND EXISTS (
        SELECT 1
        FROM public.campaigns
        WHERE campaigns.id::text = (storage.foldername(name))[1]
          AND campaigns.owner_id = (SELECT auth.uid())
    )
);

-- Allow campaign owners to replace their icons.
CREATE POLICY "Campaign owners can update their icons"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'campaign-icons'
    AND EXISTS (
        SELECT 1
        FROM public.campaigns
        WHERE campaigns.id::text = (storage.foldername(name))[1]
          AND campaigns.owner_id = (SELECT auth.uid())
    )
)
WITH CHECK (
    bucket_id = 'campaign-icons'
    AND EXISTS (
        SELECT 1
        FROM public.campaigns
        WHERE campaigns.id::text = (storage.foldername(name))[1]
          AND campaigns.owner_id = (SELECT auth.uid())
    )
);

-- Allow campaign owners to remove their icons.
CREATE POLICY "Campaign owners can delete their icons"
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'campaign-icons'
    AND EXISTS (
        SELECT 1
        FROM public.campaigns
        WHERE campaigns.id::text = (storage.foldername(name))[1]
          AND campaigns.owner_id = (SELECT auth.uid())
    )
);