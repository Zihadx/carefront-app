-- `appointment_type` stays a plain label (brief lists a separate
-- "appointment_types" table, but M22's `PatientAppointment.appointmentType`
-- is already just a string — "Consultation", "Progress check" — with no
-- duration, pricing, or booking-flow logic hanging off it anywhere in the
-- app today. A lookup table for a free-text label nothing else references
-- would be exactly the over-engineering the brief warns against; this
-- column is where that table becomes worth adding, if a real need shows up.
create table appointments (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  patient_id uuid not null references patients(id) on delete cascade,
  service_id uuid references services(id) on delete set null,
  provider_id uuid references providers(id) on delete set null,
  location_id uuid references locations(id) on delete set null,
  appointment_type text not null,
  scheduled_at timestamptz not null,
  status appointment_status not null default 'upcoming',
  reschedule_requested boolean not null default false,
  notes text,
  created_at timestamptz not null default now()
);

create index appointments_practice_id_idx on appointments(practice_id);
create index appointments_patient_id_idx on appointments(patient_id);
create index appointments_provider_id_idx on appointments(provider_id);
create index appointments_scheduled_at_idx on appointments(scheduled_at);
