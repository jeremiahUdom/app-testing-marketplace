ALTER TABLE public.campaign_members
ADD COLUMN participation_status TEXT NOT NULL DEFAULT 'joined'
CONSTRAINT campaign_members_participation_status_check
CHECK (
  participation_status IN ('joined', 'completed', 'left')
);