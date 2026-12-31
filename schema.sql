begin;
create table public.trywin_games(id uuid primary key default gen_random_uuid(), owner uuid not null references auth.users(id), title text not null, invite uuid not null default gen_random_uuid(), state jsonb not null, revision integer not null default 0, members jsonb not null default '{}', receipts jsonb not null default '{}');
alter table public.trywin_games enable row level security;
revoke all on public.trywin_games from public, anon, authenticated, service_role;
grant select,insert,update on public.trywin_games to service_role;
commit;
