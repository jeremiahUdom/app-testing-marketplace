create or replace view public.public_campaign_details
with (security_invoker = false)
as
select
    id,
    app_name,
    app_icon_url,
    description,
    instructions,
    testing_link,
    created_at
from public.campaigns
where status = 'open';

grant select on public.public_campaign_details
to anon, authenticated;

comment on view public.public_campaign_details is
'Public campaign details for open campaigns. Excludes private contact email and owner ID.';