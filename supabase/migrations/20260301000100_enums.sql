-- Enums mirror existing Zod enums 1:1 (brief: use existing types/config as
-- source of truth) rather than inventing new vocabulary at the DB layer:
--   specialty              <- lib/validation/practice.ts: specialtySchema
--   practice_member_role   <- lib/auth/roles.ts: ROLES (minus "patient" —
--                              a patient is a row in `patients`, not a
--                              `practice_members` role; see that table)
--   appointment_status     <- lib/validation/patient.ts: appointmentStatusSchema
--   invoice_status         <- lib/validation/patient.ts: invoiceStatusSchema
--   message_sender         <- lib/validation/patient.ts: messageSchema.from
--   contact_method         <- lib/validation/booking.ts / lead.ts: contactMethod
--   lead_timeframe         <- lib/validation/lead.ts: timeframe
--   financing_interest     <- lib/validation/lead.ts: financingInterest

create type specialty as enum (
  'dental',
  'orthodontics',
  'cosmetic-dentistry',
  'med-spa',
  'aesthetic-clinic',
  'plastic-surgery',
  'physiotherapy',
  'dermatology',
  'private-medical-clinic'
);

-- Practice-side roles only. "patient" isn't here — see the comment on
-- `patients` below for why a patient is modeled as its own table rather
-- than a fourth value in this enum.
create type practice_member_role as enum ('staff', 'provider', 'admin');

create type appointment_status as enum ('upcoming', 'completed', 'cancelled');
create type invoice_status as enum ('paid', 'due', 'overdue');
create type message_sender as enum ('patient', 'practice');
create type contact_method as enum ('email', 'phone', 'text');
create type lead_timeframe as enum ('immediate', 'within-30-days', 'within-90-days', 'exploring');
create type financing_interest as enum ('yes', 'no', 'unsure');
create type lead_status as enum ('new', 'contacted', 'booked', 'closed');
