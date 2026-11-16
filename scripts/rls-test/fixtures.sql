-- Test fixtures layered on top of the real seed.sql, for exercising RLS.
-- Not part of the shipped project — see README.md.

do $$
declare
  luma_id uuid;
  maison_id uuid;
  luma_provider_id uuid;
begin
  select id into luma_id from practices where slug = 'luma-dental-studio';
  select id into maison_id from practices where slug = 'maison-aesthetics';
  select id into luma_provider_id from providers where practice_id = luma_id limit 1;

  -- auth.users
  insert into auth.users (id, email) values
    ('00000000-0000-0000-0000-00000000000a', 'patient-a@test.local'),
    ('00000000-0000-0000-0000-00000000000b', 'patient-b@test.local'),
    ('00000000-0000-0000-0000-00000000000c', 'patient-maison@test.local'),
    ('00000000-0000-0000-0000-00000000000d', 'staff-luma@test.local'),
    ('00000000-0000-0000-0000-00000000000e', 'provider-luma@test.local'),
    ('00000000-0000-0000-0000-00000000000f', 'admin-luma@test.local');

  -- patients
  insert into patients (id, practice_id, full_name) values
    ('00000000-0000-0000-0000-00000000000a', luma_id, 'Patient A'),
    ('00000000-0000-0000-0000-00000000000b', luma_id, 'Patient B'),
    ('00000000-0000-0000-0000-00000000000c', maison_id, 'Patient Maison');

  -- practice_members
  insert into practice_members (id, practice_id, role, provider_id) values
    ('00000000-0000-0000-0000-00000000000d', luma_id, 'staff', null),
    ('00000000-0000-0000-0000-00000000000e', luma_id, 'provider', luma_provider_id),
    ('00000000-0000-0000-0000-00000000000f', luma_id, 'admin', null);

  -- appointments: A's appointment is with the provider-practice-member's
  -- own provider row; B's is with a *different* provider at the same
  -- practice, so the provider-scoping test actually proves something.
  insert into appointments (id, practice_id, patient_id, provider_id, appointment_type, scheduled_at, status) values
    ('00000000-0000-0000-0000-0000000000a1', luma_id, '00000000-0000-0000-0000-00000000000a', luma_provider_id, 'Consultation', now() + interval '3 days', 'upcoming');
  insert into appointments (id, practice_id, patient_id, provider_id, appointment_type, scheduled_at, status)
    select '00000000-0000-0000-0000-0000000000b1', luma_id, '00000000-0000-0000-0000-00000000000b', id, 'Consultation', now() + interval '4 days', 'upcoming'
    from providers where practice_id = luma_id and id <> luma_provider_id limit 1;
end $$;
