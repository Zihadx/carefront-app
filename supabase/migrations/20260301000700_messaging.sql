-- Secure-message prototype (brief M22), modeled relationally now that a
-- real patient/practice identity exists to attach it to — M22's actual UI
-- still reads the static per-practice fixture (`patient-demo.ts`) plus a
-- session-only Redux layer; wiring the Patient Portal to these tables
-- instead is follow-on work for whichever milestone first needs the
-- portal to show real, persisted data, not part of M23's own scope.
create table message_threads (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  patient_id uuid not null references patients(id) on delete cascade,
  subject text not null,
  -- Omitted = sent by "Care Team" generically, same convention as the TS
  -- `MessageThread.providerId` it mirrors.
  provider_id uuid references providers(id) on delete set null,
  created_at timestamptz not null default now()
);

create index message_threads_patient_id_idx on message_threads(patient_id);

create table patient_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references message_threads(id) on delete cascade,
  sender message_sender not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index patient_messages_thread_id_idx on patient_messages(thread_id);
