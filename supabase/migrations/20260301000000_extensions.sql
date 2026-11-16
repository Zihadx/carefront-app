-- CareFront database foundation (M23).
-- Written for a real Supabase project: `auth.users`, `auth.uid()`, and the
-- `authenticated`/`anon`/`service_role` roles below are all provided by the
-- Supabase platform itself, not created here.

create extension if not exists "pgcrypto"; -- gen_random_uuid()
