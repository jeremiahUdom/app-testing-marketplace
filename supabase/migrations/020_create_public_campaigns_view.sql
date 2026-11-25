-- Creates a public view for browsing open campaigns.
-- Exposes only the fields required by the browse feature.
-- Excludes sensitive fields such as contact_email and owner_id.
-- Uses the view owner's permissions to bypass the base table's
-- owner-only RLS policy for public campaign discovery.

create or replace view public.public_campaigns
with (security_invoker = false)
as
select
    id,
    app_name,
    app_icon_url,
    description
from public.campaigns
where status = 'open';

-- Allow anonymous and authenticated users to read public campaigns.
grant select on public.public_campaigns
to anon, authenticated;

-- Document the view.
comment on view public.public_campaigns is
'Public view of open campaigns. Exposes only id, app_name, app_icon_url, and description for campaign discovery. Excludes private campaign information such as contact_email and owner_id.';