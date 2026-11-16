\pset format unaligned
\pset tuples_only on

-- Every scenario is its own transaction: SET LOCAL only takes effect
-- inside a transaction block (confirmed the hard way — an earlier,
-- un-transactioned version of this script silently ran every query as
-- the unrestricted superuser instead of the simulated role, and TEST 12
-- actually overwrote Patient B's name before this was caught). Each
-- mutating test rolls back so fixtures stay clean for the next run.

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000a';
select 'TEST 1 (patient A: only own appointment, expect [a1]): ' || string_agg(id::text, ',') from appointments;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000a';
select 'TEST 2 (patient A selecting patient B directly, expect 0): ' || count(*) from patients where id = '00000000-0000-0000-0000-00000000000b';
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000b';
select 'TEST 3 (patient B: only own appointment, expect [b1]): ' || string_agg(id::text, ',') from appointments;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000e';
select 'TEST 4 (provider: only their own patient''s appointment, expect [a1]): ' || string_agg(id::text, ',') from appointments;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000d';
select 'TEST 5 (staff: both appointments at their practice, expect 2): ' || count(*) from appointments;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000d';
select 'TEST 6 (luma staff selecting maison patient, expect 0): ' || count(*) from patients where id = '00000000-0000-0000-0000-00000000000c';
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000f';
select 'TEST 7 (luma admin sees all 3 practice_members, expect 3): ' || count(*) from practice_members;
commit;

begin;
set local role = 'anon';
select 'TEST 8a (anon reads services, expect >0): ' || count(*) from services;
select 'TEST 8b (anon reads patients, expect 0): ' || count(*) from patients;
select 'TEST 8c (anon reads appointments, expect 0): ' || count(*) from appointments;
commit;

begin;
set local role = 'anon';
insert into leads (practice_id, name, email, phone, contact_method, timeframe, financing_interest)
  select id, 'Anon Test Lead', 'anon@test.local', '555-0100', 'email', 'exploring', 'unsure' from practices limit 1;
select 'TEST 9a (anon inserted a lead successfully, see rowcount above)';
select 'TEST 9b (anon reads leads back, expect 0): ' || count(*) from leads;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000d';
select 'TEST 10 (luma staff reads the anon-submitted lead, expect 1): ' || count(*) from leads where email = 'anon@test.local';
commit;

begin;
set local role = 'authenticated';
select 'TEST 11 (authenticated, no uid set at all, patients visible, expect 0): ' || count(*) from patients;
commit;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000a';
update patients set full_name = 'HACKED' where id = '00000000-0000-0000-0000-00000000000b';
select 'TEST 12 (patient A tried to rename patient B — rows actually changed): ' || (select count(*) from patients where full_name = 'HACKED');
rollback;

begin;
set local role = 'authenticated';
set local app.current_uid = '00000000-0000-0000-0000-00000000000a';
delete from appointments where id = '00000000-0000-0000-0000-0000000000b1';
select 'TEST 13 (patient A tried to delete patient B''s appointment via a non-granted DELETE — still present after): ' || (select count(*) from appointments where id = '00000000-0000-0000-0000-0000000000b1');
rollback;
