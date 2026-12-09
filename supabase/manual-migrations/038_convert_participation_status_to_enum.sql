-- Migration: convert_participation_status_to_enum
-- Description:
-- Removes the old text-based CHECK constraint and converts
-- campaign_members.participation_status to public.participation_status.

-- 1. Drop the old CHECK constraint.
ALTER TABLE public.campaign_members
  DROP CONSTRAINT campaign_members_participation_status_check;

-- 2. Remove the existing default.
ALTER TABLE public.campaign_members
  ALTER COLUMN participation_status DROP DEFAULT;

-- 3. Convert the column to the enum.
ALTER TABLE public.campaign_members
  ALTER COLUMN participation_status
  TYPE public.participation_status
  USING participation_status::text::public.participation_status;

-- 4. Restore the default.
ALTER TABLE public.campaign_members
  ALTER COLUMN participation_status
  SET DEFAULT 'joined'::public.participation_status;