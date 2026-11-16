# Local RLS test harness

This folder is **not** part of the Supabase project — it's a lightweight
compatibility shim for exercising `supabase/migrations/*.sql` against a
plain local Postgres instance when the Supabase CLI / Docker stack isn't
available (e.g. a sandboxed environment with no network access to pull the
Supabase CLI's container images).

`shim.sql` creates just enough of a real Supabase project's `auth` schema —
`auth.users`, `auth.uid()`, and the `anon`/`authenticated`/`service_role`
roles — to let the real migrations apply unmodified and let RLS policies be
tested with `SET ROLE` + a settable `app.current_uid` GUC standing in for a
JWT's `sub` claim, the same pattern Supabase's own docs suggest for local
RLS testing.

Run against a real Supabase project, none of this is used — Supabase
already provides `auth.*` and these roles. Never run `shim.sql` against a
real project.
