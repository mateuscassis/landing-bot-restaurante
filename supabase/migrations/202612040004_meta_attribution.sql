alter table public.leads
  add column if not exists fbclid text,
  add column if not exists meta_event_id text;

create unique index if not exists leads_meta_event_id_idx
  on public.leads(meta_event_id)
  where meta_event_id is not null;
