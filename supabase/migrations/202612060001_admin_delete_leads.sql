create policy "Admins delete leads"
on public.leads for delete
to authenticated
using ((select public.is_admin()));

grant delete on public.leads to authenticated;
