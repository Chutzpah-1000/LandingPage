create table if not exists public.test (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  message text not null default 'supabase connection test'
);

alter table public.test enable row level security;

drop policy if exists "Allow public insert into test" on public.test;
create policy "Allow public insert into test"
on public.test
for insert
to anon
with check (true);

drop policy if exists "Block public select from test" on public.test;
create policy "Block public select from test"
on public.test
for select
to anon
using (false);
