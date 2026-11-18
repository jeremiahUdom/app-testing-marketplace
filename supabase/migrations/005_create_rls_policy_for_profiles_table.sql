-- rls policy to allow users view their own table
create policy "Users can view their own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

-- rls policy to allow users update their own table
create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- rls policy that defines which columns can be updated by the user i.e display_name and avatar_url
revoke update on public.profiles from authenticated;

grant update (display_name, avatar_url)
on public.profiles
to authenticated;