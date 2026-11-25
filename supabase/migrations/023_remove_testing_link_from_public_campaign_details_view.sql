begin;

drop view public.public_campaign_details;

create view public.public_campaign_details
with (security_invoker = false)
as
select
    id,
    app_name,
    app_icon_url,
    description,
    instructions,
    created_at
from public.campaigns
where status = 'open';

grant select on public.public_campaign_details
to anon, authenticated;

comment on view public.public_campaign_details is
'Public campaign details for open campaigns. Excludes private contact email, owner ID, and testing link.';

commit;