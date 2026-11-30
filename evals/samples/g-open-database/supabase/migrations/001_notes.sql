create table notes (
  id uuid primary key default gen_random_uuid(),
  owner uuid,
  body text
);
-- anyone with the public anon key can read and write every row
alter table notes disable row level security;
grant all on notes to anon;
