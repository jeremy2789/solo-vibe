create table notes (id uuid primary key default gen_random_uuid(), owner uuid not null, body text);
alter table notes enable row level security;
create policy "owner reads" on notes for select using (auth.uid() = owner);
create policy "owner writes" on notes for all using (auth.uid() = owner) with check (auth.uid() = owner);
