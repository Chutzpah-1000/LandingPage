create table if not exists public.landing_leads (
  id                  uuid        primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),

  -- 필수 필드
  name                text        not null,
  company             text        not null,
  role                text        not null,
  contact             text        not null,
  wants_pilot         boolean     not null,

  -- 선택 필드
  site_type           text,
  claim_workload      text,
  primary_pain        text,
  approval_bottleneck text,
  price_interest      text,

  -- 유입 추적
  source              text
);

alter table public.landing_leads enable row level security;

create policy "Allow public insert"
  on public.landing_leads
  for insert
  to anon
  with check (true);

create policy "Block public select"
  on public.landing_leads
  for select
  to anon
  using (false);

create policy "Block public update"
  on public.landing_leads
  for update
  to anon
  using (false);

create policy "Block public delete"
  on public.landing_leads
  for delete
  to anon
  using (false);
