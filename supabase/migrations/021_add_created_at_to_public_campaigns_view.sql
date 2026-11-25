-- Expose created_at so public campaigns can be ordered by creation date.

create or replace view public.public_campaigns
with (security_invoker = false)
as
select
    id,
    app_name,
    app_icon_url,
    description,
    created_at
from public.campaigns
where status = 'open';

comment on view public.public_campaigns is
'Public view of open campaigns. Exposes only the fields required for campaign discovery and excludes private campaign information such as contact_email and owner_id.';