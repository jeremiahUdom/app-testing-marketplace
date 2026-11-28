-- Secure public campaign views.
-- Enable SECURITY INVOKER so querying users' permissions and RLS policies
-- are respected instead of relying on the view creator's privileges.
-- Allow public access only to open campaigns and only to required columns.


-- 1. Allow public users to read only open campaigns.
CREATE POLICY "Anyone can view open campaigns"
ON public.campaigns
FOR SELECT
TO anon, authenticated
USING (status = 'open');

-- 2. Grant access only to columns used by the public views.
GRANT SELECT (
    id,
    app_name,
    app_icon_url,
    description,
    created_at,
    status,
    instructions
)
ON public.campaigns
TO anon, authenticated;

-- 3. Make both views use the querying user's permissions.
ALTER VIEW public.public_campaigns
SET (security_invoker = true);

ALTER VIEW public.public_campaign_details
SET (security_invoker = true);

-- 4. Ensure public roles can query the views.
GRANT SELECT ON public.public_campaigns
TO anon, authenticated;

GRANT SELECT ON public.public_campaign_details
TO anon, authenticated;
