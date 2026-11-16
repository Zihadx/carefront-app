-- Public-facing catalog content: locations, providers, services. Shape
-- mirrors the Zod types in lib/validation/practice.ts closely enough that
-- a future data-access layer can map a row to a `LocationSummary` /
-- `ProviderSummary` / `ServiceSummary` with no surprises.

create table locations (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  name text not null,
  address_line text not null,
  city text not null,
  hours_note text not null,
  phone text,
  email text,
  -- `LocationHoursEntry[]`, `accessibility_info text[]`, and `LocationFaq[]`
  -- (M20) are nested, location-owned content with no independent lifecycle
  -- — no other table ever references one of these rows — so JSONB here is
  -- the honest shape, the same call as `emergency_guidance` above.
  opening_hours jsonb,
  neighborhood text,
  parking_info text,
  accessibility_info text[],
  getting_here_note text,
  faqs jsonb,
  created_at timestamptz not null default now()
);

create index locations_practice_id_idx on locations(practice_id);

create table providers (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  name text not null,
  title text not null,
  bio text,
  credentials text[],
  created_at timestamptz not null default now()
);

create index providers_practice_id_idx on providers(practice_id);

-- Now that `providers` exists, link `practice_members.provider_id` to it —
-- a "provider" role member *is* one of the practice's own providers.
alter table practice_members
  add constraint practice_members_provider_id_fkey
  foreign key (provider_id) references providers(id) on delete set null;

-- A provider can work out of more than one location (brief M03/M20); a
-- location can have more than one provider. Join table, not an array
-- column, because M20's `getProvidersForLocation` already queries this
-- direction and a real FK keeps that query planner-friendly.
create table provider_locations (
  provider_id uuid not null references providers(id) on delete cascade,
  location_id uuid not null references locations(id) on delete cascade,
  primary key (provider_id, location_id)
);

create index provider_locations_location_id_idx on provider_locations(location_id);

create table service_categories (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  name text not null,
  "order" int not null default 0
);

create index service_categories_practice_id_idx on service_categories(practice_id);

create table services (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  category_id uuid references service_categories(id) on delete set null,
  slug text not null,
  name text not null,
  description text not null,
  -- Covers the brief's separately-named "pricing" table too: the actual TS
  -- model (`ServiceSummary`/`PracticeConfig.investmentNote`) never had a
  -- distinct pricing-tiers concept to begin with — a service publishes at
  -- most one starting figure, and the practice-level explanation of how
  -- pricing works lives on `practices.investment_note`. A `pricing` table
  -- would have had nothing real to hold.
  starting_investment text,
  -- `ServiceDetail` (M08: whatItIs, whoMayConsider, benefits, howItWorks,
  -- whatToExpect, timeline, faqs) is seven fields always read and written
  -- together as one object — exactly how `service-details.ts` itself
  -- stores it, `Record<serviceId, ServiceDetail>` — so one JSONB column,
  -- not seven nullable ones, null until a service has full detail content
  -- (brief §22's own two-stage model: summary now, detail once written).
  detail jsonb,
  related_service_ids uuid[],
  created_at timestamptz not null default now(),
  unique (practice_id, slug)
);

create index services_practice_id_idx on services(practice_id);
create index services_category_id_idx on services(category_id);

-- Which providers deliver which services — `ServiceDetail.providerIds`
-- (M08) becomes a real join table, which is exactly what M20's
-- `getServicesForLocation`/`getLocationsForService` already derive
-- client-side from the equivalent in-memory structure. A real FK here is
-- what lets that derivation become a real query instead of an in-memory
-- scan once the app starts reading from this schema.
create table provider_services (
  provider_id uuid not null references providers(id) on delete cascade,
  service_id uuid not null references services(id) on delete cascade,
  primary key (provider_id, service_id)
);

create index provider_services_service_id_idx on provider_services(service_id);

-- Financing options named explicitly in the brief's table list, and real
-- enough to deserve its own table rather than a JSONB blob: a financing
-- partner (e.g. "CareCredit") is a plausible independent entity a
-- practice might reuse or a future admin screen might manage on its own.
create table financing_options (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  label text not null,
  detail text not null,
  "order" int not null default 0
);

create index financing_options_practice_id_idx on financing_options(practice_id);
