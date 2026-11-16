-- Row Level Security (brief: "Do not rely on frontend checks for
-- authorization"). Every table gets RLS enabled; a table with RLS on and
-- no policy for a given command is inaccessible to `anon`/`authenticated`
-- for that command by default — `service_role` (the admin client in
-- `lib/supabase/server.ts`) bypasses RLS entirely, which is exactly the
-- "server-side, service-role-only" write path M21 already established for
-- `app_metadata.role`.
--
-- Two helper functions do the repeated "is this user staff/admin of this
-- practice" / "is this user the provider on this row" checks so individual
-- policies stay one-line readable instead of repeating the same subquery
-- on every table. `security definer` with a pinned `search_path` is the
-- standard, safe pattern for an RLS helper (it needs to read
-- `practice_members` regardless of the calling user's own row-level
-- access to it, which would otherwise be circular).

create or replace function public.is_practice_member(target_practice_id uuid, allowed_roles practice_member_role[] default null)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from practice_members pm
    where pm.id = auth.uid()
      and pm.practice_id = target_practice_id
      and (allowed_roles is null or pm.role = any(allowed_roles))
  );
$$;

create or replace function public.is_own_provider(target_provider_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from practice_members pm
    where pm.id = auth.uid()
      and pm.provider_id = target_provider_id
  );
$$;

alter table organizations enable row level security;
alter table practices enable row level security;
alter table practice_members enable row level security;
alter table locations enable row level security;
alter table providers enable row level security;
alter table provider_locations enable row level security;
alter table service_categories enable row level security;
alter table services enable row level security;
alter table provider_services enable row level security;
alter table financing_options enable row level security;
alter table outcomes enable row level security;
alter table reviews enable row level security;
alter table resource_categories enable row level security;
alter table articles enable row level security;
alter table patients enable row level security;
alter table appointments enable row level security;
alter table message_threads enable row level security;
alter table patient_messages enable row level security;
alter table invoices enable row level security;
alter table leads enable row level security;
alter table lead_events enable row level security;
alter table ai_conversations enable row level security;
alter table ai_messages enable row level security;
alter table patient_documents enable row level security;
alter table notifications enable row level security;
alter table analytics_events enable row level security;

-- ── Organizations: practice-side members only, never public ───────────
create policy "org members can view their organization"
  on organizations for select to authenticated
  using (exists (select 1 from practices p where p.organization_id = organizations.id and is_practice_member(p.id)));

-- ── Public catalog + content: the marketing site reads these with no
--    login at all, so `anon` is granted select exactly like `authenticated`.
--    No write policy for either — content management is staff/admin
--    tooling that doesn't exist until the Admin Shell (M24); until then
--    only `service_role` (seeding, server-side ops) can write, which is
--    the correct, secure default rather than an oversight. ──────────────
create policy "practices are publicly readable" on practices for select to anon, authenticated using (true);
create policy "locations are publicly readable" on locations for select to anon, authenticated using (true);
create policy "providers are publicly readable" on providers for select to anon, authenticated using (true);
create policy "provider_locations are publicly readable" on provider_locations for select to anon, authenticated using (true);
create policy "service_categories are publicly readable" on service_categories for select to anon, authenticated using (true);
create policy "services are publicly readable" on services for select to anon, authenticated using (true);
create policy "provider_services are publicly readable" on provider_services for select to anon, authenticated using (true);
create policy "financing_options are publicly readable" on financing_options for select to anon, authenticated using (true);
create policy "outcomes are publicly readable" on outcomes for select to anon, authenticated using (true);
create policy "reviews are publicly readable" on reviews for select to anon, authenticated using (true);
create policy "resource_categories are publicly readable" on resource_categories for select to anon, authenticated using (true);
create policy "articles are publicly readable" on articles for select to anon, authenticated using (true);

-- ── practice_members: see your own membership, or every member of a
--    practice you administer (brief: "Admins should have appropriate
--    organization-level access"). ─────────────────────────────────────
create policy "members can view their own membership"
  on practice_members for select to authenticated
  using (id = auth.uid() or is_practice_member(practice_id, array['admin']::practice_member_role[]));

-- ── Patients: strictly "patients can only access their own" (brief),
--    plus practice staff/admin, plus a provider for a patient they
--    actually have an appointment with — not blanket provider access. ──
create policy "patients can view their own record"
  on patients for select to authenticated
  using (
    id = auth.uid()
    or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[])
    or exists (select 1 from appointments a where a.patient_id = patients.id and is_own_provider(a.provider_id))
  );

create policy "patients can update their own record"
  on patients for update to authenticated
  using (id = auth.uid() or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[]));
-- No client-side insert policy: a patient row is created server-side with
-- the service-role client in `signUpAction` (`app/auth/actions.ts`), the
-- same pattern M21 already uses for `app_metadata.role` — not something an
-- authenticated client should be able to self-insert with an arbitrary
-- `practice_id`.

-- ── Appointments: the patient's own, staff/admin of the practice, or the
--    assigned provider (brief: "Providers should only access appropriate
--    provider workflows" — their own appointments, not the whole practice's). ──
create policy "appointments are visible to the patient, their provider, or staff"
  on appointments for select to authenticated
  using (
    patient_id = auth.uid()
    or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[])
    or is_own_provider(provider_id)
  );

create policy "staff can create appointments"
  on appointments for insert to authenticated
  with check (is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[]));

create policy "patients, their provider, or staff can update an appointment"
  on appointments for update to authenticated
  using (
    patient_id = auth.uid()
    or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[])
    or is_own_provider(provider_id)
  );

-- ── Messaging: the patient's own threads, their assigned provider, or
--    practice staff/admin. ─────────────────────────────────────────────
create policy "message threads are visible to the patient or practice"
  on message_threads for select to authenticated
  using (
    patient_id = auth.uid()
    or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[])
    or is_own_provider(provider_id)
  );

create policy "patients or practice staff can start a thread"
  on message_threads for insert to authenticated
  with check (
    patient_id = auth.uid()
    or is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[])
  );

create policy "messages are visible to participants in the thread"
  on patient_messages for select to authenticated
  using (exists (
    select 1 from message_threads t
    where t.id = patient_messages.thread_id
      and (
        t.patient_id = auth.uid()
        or is_practice_member(t.practice_id, array['staff', 'admin']::practice_member_role[])
        or is_own_provider(t.provider_id)
      )
  ));

create policy "participants can send a message in their own thread"
  on patient_messages for insert to authenticated
  with check (exists (
    select 1 from message_threads t
    where t.id = patient_messages.thread_id
      and (
        t.patient_id = auth.uid()
        or is_practice_member(t.practice_id, array['staff', 'provider', 'admin']::practice_member_role[])
      )
  ));

-- ── Invoices: the patient's own, or practice staff/admin (billing). ────
create policy "invoices are visible to the patient or billing staff"
  on invoices for select to authenticated
  using (patient_id = auth.uid() or is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[]));

create policy "billing staff can manage invoices"
  on invoices for all to authenticated
  using (is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[]))
  with check (is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[]));

-- ── Leads: anyone can submit the public lead-qualification form (brief
--    M17 — no login required), but only that practice's staff can ever
--    read a lead back. The same "public can write, only staff can read"
--    shape repeats for lead_events, ai_conversations/ai_messages, and
--    analytics_events below — each backs a form or a tracked event an
--    anonymous site visitor triggers. ──────────────────────────────────
create policy "anyone can submit a lead" on leads for insert to anon, authenticated with check (true);
create policy "practice staff can view their leads"
  on leads for select to authenticated using (is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[]));
create policy "practice staff can update their leads"
  on leads for update to authenticated using (is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[]));

create policy "lead activity can be recorded" on lead_events for insert to anon, authenticated with check (true);
create policy "practice staff can view lead activity"
  on lead_events for select to authenticated
  using (exists (select 1 from leads l where l.id = lead_events.lead_id and is_practice_member(l.practice_id, array['staff', 'provider', 'admin']::practice_member_role[])));

-- ── AI Concierge: anonymous visitors chat with it constantly, so
--    conversations/messages must be insertable without a session; only
--    staff (or the patient, once identified) can read the transcript. ──
create policy "ai conversations can be started by anyone" on ai_conversations for insert to anon, authenticated with check (true);
create policy "ai conversations are visible to the patient or staff"
  on ai_conversations for select to authenticated
  using (patient_id = auth.uid() or is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[]));
create policy "staff can link a conversation to a patient or lead"
  on ai_conversations for update to authenticated
  using (is_practice_member(practice_id, array['staff', 'provider', 'admin']::practice_member_role[]));

create policy "ai messages can be recorded by anyone" on ai_messages for insert to anon, authenticated with check (true);
create policy "ai messages are visible to the patient or staff"
  on ai_messages for select to authenticated
  using (exists (
    select 1 from ai_conversations c
    where c.id = ai_messages.conversation_id
      and (c.patient_id = auth.uid() or is_practice_member(c.practice_id, array['staff', 'provider', 'admin']::practice_member_role[]))
  ));

-- ── Patient documents: the patient's own, or staff/their provider. ─────
create policy "patient documents are visible to the patient or care team"
  on patient_documents for select to authenticated
  using (
    patient_id = auth.uid()
    or exists (
      select 1 from patients p
      where p.id = patient_documents.patient_id
        and is_practice_member(p.practice_id, array['staff', 'provider', 'admin']::practice_member_role[])
    )
  );

-- ── Notifications: strictly your own, patient or staff side. ───────────
create policy "notifications are visible to their owner"
  on notifications for select to authenticated
  using (patient_id = auth.uid() or practice_member_id = auth.uid());

create policy "owners can mark their notification read"
  on notifications for update to authenticated
  using (patient_id = auth.uid() or practice_member_id = auth.uid());

-- ── Analytics: write-only for visitors, read-only for staff. ───────────
create policy "analytics events can be recorded by anyone" on analytics_events for insert to anon, authenticated with check (true);
create policy "practice staff can view their analytics"
  on analytics_events for select to authenticated using (is_practice_member(practice_id, array['staff', 'admin']::practice_member_role[]));
