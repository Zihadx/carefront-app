-- Local-only Supabase compatibility shim. See README.md. Never run this
-- against a real Supabase project — it already provides everything here.

create schema if not exists auth;

create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  raw_app_meta_data jsonb not null default '{}'::jsonb,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Real Supabase reads the JWT's `sub` claim; here, a settable session GUC
-- stands in for it so a test script can `set local app.current_uid = '...'`
-- to simulate "signed in as this user" before running a query.
create or replace function auth.uid() returns uuid
language sql stable
as $$
  select nullif(current_setting('app.current_uid', true), '')::uuid
$$;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin bypassrls;
  end if;
end $$;

grant usage on schema auth, public to anon, authenticated, service_role;
grant select on auth.users to anon, authenticated, service_role;
