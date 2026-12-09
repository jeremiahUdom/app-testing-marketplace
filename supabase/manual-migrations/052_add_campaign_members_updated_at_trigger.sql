-- Add updated_at column to campaign_members
ALTER TABLE public.campaign_members
ADD COLUMN updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Create trigger to automatically update updated_at
CREATE TRIGGER set_campaign_members_updated_at
BEFORE UPDATE ON public.campaign_members
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();