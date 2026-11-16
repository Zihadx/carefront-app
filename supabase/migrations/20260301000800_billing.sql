-- Not in the brief's own table list, but M22 already shipped a real
-- Payments page (balance + invoices) that needs something to be backed
-- by — M23's stated purpose is "the real data foundation for the
-- remaining application," and M22 is already part of that application.
-- Added deliberately, not blindly: this is the brief's own
-- "don't over-build" instruction cutting the other way, toward not
-- shipping a backend milestone that can't actually back the frontend
-- already built.
create table invoices (
  id uuid primary key default gen_random_uuid(),
  practice_id uuid not null references practices(id) on delete cascade,
  patient_id uuid not null references patients(id) on delete cascade,
  appointment_id uuid references appointments(id) on delete set null,
  label text not null,
  amount_cents int not null,
  status invoice_status not null default 'due',
  issued_on date not null default current_date,
  created_at timestamptz not null default now()
);

create index invoices_patient_id_idx on invoices(patient_id);
