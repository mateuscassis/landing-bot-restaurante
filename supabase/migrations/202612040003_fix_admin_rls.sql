create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Admins read leads" on public.leads;
drop policy if exists "Admins update leads" on public.leads;

create policy "Admins read leads"
on public.leads for select
to authenticated
using ((select public.is_admin()));

create policy "Admins update leads"
on public.leads for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
