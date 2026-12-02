-- Eseguibile più volte senza errori.
create table if not exists watches (id uuid primary key default gen_random_uuid(), created_at timestamptz default now());
alter table watches
  add column if not exists slug text,
  add column if not exists brand text,
  add column if not exists model text,
  add column if not exists reference text,
  add column if not exists year int,
  add column if not exists case_size_mm numeric,
  add column if not exists material text,
  add column if not exists condition text,
  add column if not exists box_papers text,
  add column if not exists price_eur numeric,
  add column if not exists description text,
  add column if not exists photos text[] default '{}',
  add column if not exists status text default 'available';
create unique index if not exists watches_slug_key on watches(slug);

create table if not exists inquiries (id uuid primary key default gen_random_uuid(), created_at timestamptz default now());
alter table inquiries
  add column if not exists kind text,
  add column if not exists payload jsonb,
  add column if not exists photos text[] default '{}';

alter table watches enable row level security;
alter table inquiries enable row level security;

drop policy if exists "catalogo pubblico" on watches;
create policy "catalogo pubblico" on watches for select using (true);
drop policy if exists "invio richieste" on inquiries;
create policy "invio richieste" on inquiries for insert with check (true);
drop policy if exists "admin watches" on watches;
create policy "admin watches" on watches for all to authenticated using (true) with check (true);
drop policy if exists "admin inquiries" on inquiries;
create policy "admin inquiries" on inquiries for select to authenticated using (true);

insert into storage.buckets (id, name, public) values ('watches','watches',true) on conflict do nothing;
insert into storage.buckets (id, name, public) values ('requests','requests',true) on conflict do nothing;
drop policy if exists "foto pubbliche" on storage.objects;
create policy "foto pubbliche" on storage.objects for select using (bucket_id='watches');
drop policy if exists "admin upload" on storage.objects;
create policy "admin upload" on storage.objects for all to authenticated using (bucket_id='watches') with check (bucket_id='watches');
drop policy if exists "upload richieste" on storage.objects;
create policy "upload richieste" on storage.objects for insert to anon with check (bucket_id='requests');
drop policy if exists "lettura richieste" on storage.objects;
create policy "lettura richieste" on storage.objects for select using (bucket_id='requests');
