-- Real Supabase projects grant broad table-level privileges to
-- anon/authenticated automatically and rely on RLS as the actual access
-- control, same as every major Postgres-as-a-backend platform. Replicating
-- that here so RLS policies have a base grant to apply to — a policy with
-- no underlying GRANT just denies regardless of the policy.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select, insert on all tables in schema public to anon;
