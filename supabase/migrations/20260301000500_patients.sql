-- `patients` is a 1:1 profile extension of `auth.users` (brief M21's own
-- pattern: Supabase Auth owns identity, app tables extend it), not a
-- fourth `practice_member_role` — a patient isn't staff-side at all, and
-- giving them a different primary table (keyed by the same id) is what
-- lets every patient-scoped table below use the simple, fast RLS predicate
-- `patient_id = auth.uid()` with no join through a shared "users" table.
--
-- `practice_id` is NOT NULL: in this demo, a CareFront account belongs to
-- one practice (the one active when the person signed up) — see the M21
-- sign-up form's hidden `practice` field, added alongside this migration.
-- A person wanting a portal login at a second demo practice signs up
-- again; that's a deliberate simplification for three unrelated demo
-- practices, not a real multi-practice patient network.
create table patients (
  id uuid primary key references auth.users(id) on delete cascade,
  practice_id uuid not null references practices(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

create index patients_practice_id_idx on patients(practice_id);
