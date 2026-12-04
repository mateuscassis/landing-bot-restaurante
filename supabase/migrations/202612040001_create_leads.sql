create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company_name text not null,
  role text not null,
  email text,
  phone text not null,
  business_segment text not null,
  service_interest text not null,
  problem_description text not null,
  current_process text not null,
  existing_system text,
  estimated_users text,
  budget_range text not null,
  expected_timeline text not null,
  score integer not null check (score between 0 and 100),
  qualification text not null check (qualification in ('frio','morno','quente')),
  status text not null default 'Novo lead',
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_page text,
  estimated_value numeric,
  proposal_value numeric,
  loss_reason text,
  privacy_notice_version text not null,
  privacy_acknowledged_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  user_id uuid,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  user_id uuid,
  activity_type text not null,
  description text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  user_id uuid,
  scheduled_at timestamptz not null,
  completed_at timestamptz,
  description text not null,
  status text not null default 'pendente',
  created_at timestamptz not null default now()
);

create index if not exists leads_phone_created_idx on public.leads(phone, created_at desc);
create index if not exists leads_status_idx on public.leads(status);
create index if not exists leads_score_idx on public.leads(score desc);
create index if not exists leads_segment_idx on public.leads(business_segment);

alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
alter table public.lead_activities enable row level security;
alter table public.follow_ups enable row level security;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Admins read leads"
on public.leads for select
to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Admins update leads"
on public.leads for update
to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

grant select, insert on public.leads to service_role;
grant select, update on public.leads to authenticated;
