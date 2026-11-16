-- Lead capture (brief M17/M26/M27's foundation). Columns mirror
-- `lib/validation/lead.ts`'s `leadQualificationSchema` exactly. No
-- `lead_scores` table yet: M27 (AI Lead Intelligence) doesn't exist, and
-- nothing in the app computes a persisted score today —
-- `lib/ai/lead-scoring.ts` scores a lead in memory, for display in the
-- same request, not as a stored history. `score`/`score_label` are added
-- here as nullable columns a future M27 can start writing to, rather than
-- a whole related table with no current writer and no current reader.
create table leads (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  contact_method contact_method not null,
  timeframe lead_timeframe not null,
  financing_interest financing_interest not null,
  notes text,
  status lead_status not null default 'new',
  score int,
  score_label text,
  created_at timestamptz not null default now()
);

create index leads_practice_id_idx on leads(practice_id);
create index leads_status_idx on leads(status);

-- Activity timeline (brief M26: page views, service views, AI
-- conversations, pricing interaction, booking started/abandoned/requested,
-- staff contact, stage changes). `event_type`/`data` rather than one
-- column per possible event — the set of event types is exactly the kind
-- of thing M26's own UI will expand before this table's shape should be
-- re-litigated.
create table lead_events (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references leads(id) on delete cascade,
  event_type text not null,
  data jsonb,
  created_at timestamptz not null default now()
);

create index lead_events_lead_id_idx on lead_events(lead_id);

-- AI Concierge conversations (brief M13–M19). `patient_id` and `lead_id`
-- are both nullable and independent: most AI conversations are with an
-- anonymous visitor who is neither yet (the common case for an AI
-- concierge on a marketing site), so neither column assumes the other.
create table ai_conversations (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  patient_id uuid references patients(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  started_at timestamptz not null default now()
);

create index ai_conversations_practice_id_idx on ai_conversations(practice_id);

create table ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references ai_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  -- The detected `Intent` (`lib/ai/intent-detection.ts`) that produced this
  -- reply, when the message is an assistant turn — useful for the AI
  -- Analytics M28 promises ("common intents") without re-deriving it from
  -- raw text later.
  intent text,
  created_at timestamptz not null default now()
);

create index ai_messages_conversation_id_idx on ai_messages(conversation_id);
