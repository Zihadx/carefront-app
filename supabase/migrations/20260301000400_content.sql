-- Public content: outcomes, reviews, articles (Care Library). Also public
-- read, same tier as the catalog tables in the previous migration.

create table outcomes (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  slug text not null,
  patient_goal text not null,
  service_id uuid not null references services(id) on delete cascade,
  provider_id uuid not null references providers(id) on delete cascade,
  timeline text not null,
  result text not null,
  experience text not null,
  -- `beforeAfterVisual` / `resultMetric` / `progressSeries` (M09): each
  -- drives a different abstract (never photographic) visual depending on
  -- specialty — optional, mutually-non-exclusive shapes, so JSONB rather
  -- than three mostly-null column groups.
  before_after_visual jsonb,
  result_metric jsonb,
  progress_series jsonb,
  created_at timestamptz not null default now(),
  unique (practice_id, slug)
);

create index outcomes_practice_id_idx on outcomes(practice_id);
create index outcomes_service_id_idx on outcomes(service_id);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  author text not null,
  rating int not null check (rating between 1 and 5),
  quote text not null,
  service_id uuid not null references services(id) on delete cascade,
  provider_id uuid not null references providers(id) on delete cascade,
  location_id uuid not null references locations(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index reviews_practice_id_idx on reviews(practice_id);
create index reviews_service_id_idx on reviews(service_id);
create index reviews_provider_id_idx on reviews(provider_id);
create index reviews_location_id_idx on reviews(location_id);

create table resource_categories (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  name text not null,
  description text not null
);

create index resource_categories_practice_id_idx on resource_categories(practice_id);

-- Replaces the brief's separately-named "articles" table: `ResourceSummary`
-- (the Care Library card) and `ArticleDetail` (the full body) are the same
-- row at two levels of detail in the existing TS model (brief §37/§19), so
-- they stay one row here too — a `resources`/`articles` split would be an
-- always-1:1 join for no benefit.
create table articles (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  category_id uuid not null references resource_categories(id) on delete cascade,
  slug text not null,
  title text not null,
  excerpt text not null,
  content_type text not null,
  related_service_ids uuid[],
  related_provider_id uuid references providers(id) on delete set null,
  read_time_minutes int not null check (read_time_minutes > 0),
  published_date date not null,
  -- Full body (M19): `ArticleSection[]` and the article's own FAQ list.
  -- Nested, article-owned, no independent identity — JSONB, same call as
  -- every other nested-content field above. `null` until M19's content is
  -- written for a given article, same as the TS model's two-stage shape.
  sections jsonb,
  faqs jsonb,
  related_resource_ids uuid[],
  created_at timestamptz not null default now(),
  unique (practice_id, slug)
);

create index articles_practice_id_idx on articles(practice_id);
create index articles_category_id_idx on articles(category_id);
