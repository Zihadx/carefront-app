-- Multi-tenant foundation (brief: Organization -> Practice -> ...).
-- Each of the three demo practices seeds as its own single-practice
-- organization — realistic for this demo, while the shape supports a real
-- multi-practice organization later without a migration.

create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- Replaces the brief's separately-listed "practice_settings" /
-- "practice_types": `practices` already carries every practice-level
-- setting `PracticeConfig` defines, and `specialty` (an enum, not a lookup
-- table) covers "practice type" — a fixed, small vocabulary that doesn't
-- need its own table. One real table beats two that would always be
-- joined 1:1.
create table practices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  -- Matches `PracticeConfig.id`/`.slug` (today the same string, e.g.
  -- "luma-dental-studio") — kept as the public slug used in URLs and by
  -- the demo practice switcher, not a surrogate the frontend never sees.
  slug text not null unique,
  name text not null,
  specialty specialty not null,
  tagline text,
  phone text not null,
  email text,
  investment_note text not null,
  -- `EmergencyGuidance` (M20) — one row's worth of practice-wide policy
  -- text, not a relational concept; a JSONB column is the honest shape.
  emergency_guidance jsonb,
  brand_override jsonb,
  created_at timestamptz not null default now()
);

create index practices_organization_id_idx on practices(organization_id);

-- Practice-side user roles (brief M21/M55's Staff/Provider/Admin), finally
-- backed by a real table instead of only `app_metadata.role`. A "provider"
-- member is additionally linked to their own `providers` row
-- (`provider_id`) so "a provider can only see their own appointments" is a
-- straightforward RLS predicate, not a name-matching heuristic.
--
-- A patient is deliberately NOT a role here — see `patients` below.
create table practice_members (
  id uuid primary key references auth.users(id) on delete cascade,
  practice_id uuid not null references practices(id) on delete cascade,
  role practice_member_role not null,
  provider_id uuid, -- FK added in 20260301000300_catalog.sql once `providers` exists
  created_at timestamptz not null default now(),
  unique (id, practice_id)
);

create index practice_members_practice_id_idx on practice_members(practice_id);
