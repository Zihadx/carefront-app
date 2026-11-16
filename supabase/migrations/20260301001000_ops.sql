-- Groundwork tables the brief names explicitly but nothing in the app
-- reads or writes yet — schema-only, same honesty as any other "not yet
-- real" gap in this project (e.g. M20's unused video resource type).

-- No UI surfaces this yet (M22's Treatment page links out to public Care
-- Library articles instead — see `patient-treatment.tsx` — not uploaded
-- files), but the brief lists it as part of the real data foundation.
create table patient_documents (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references patients(id) on delete cascade,
  appointment_id uuid references appointments(id) on delete set null,
  title text not null,
  document_type text not null,
  file_url text,
  created_at timestamptz not null default now()
);

create index patient_documents_patient_id_idx on patient_documents(patient_id);

-- Exactly one of patient_id / practice_member_id is set — a notification
-- belongs to a patient ("your appointment is tomorrow") or a staff member
-- ("new lead assigned"), never both, never neither.
create table notifications (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references patients(id) on delete cascade,
  practice_member_id uuid references practice_members(id) on delete cascade,
  title text not null,
  body text,
  read_at timestamptz,
  created_at timestamptz not null default now(),
  constraint notifications_exactly_one_owner check (
    (patient_id is not null and practice_member_id is null) or
    (patient_id is null and practice_member_id is not null)
  )
);

create index notifications_patient_id_idx on notifications(patient_id);
create index notifications_practice_member_id_idx on notifications(practice_member_id);

-- Funnel/engagement events (brief M25/M28: visitors, service views, AI
-- conversations, booking starts). `session_id` is a client-generated,
-- non-identifying token (not a patient/lead id) so anonymous visitor
-- activity — the majority of it, on a public marketing site — can still
-- be recorded; `patient_id`/`lead_id` are filled in only once a visitor
-- is identified.
create table analytics_events (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  session_id text not null,
  event_type text not null,
  patient_id uuid references patients(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  data jsonb,
  created_at timestamptz not null default now()
);

create index analytics_events_practice_id_idx on analytics_events(practice_id);
create index analytics_events_session_id_idx on analytics_events(session_id);
