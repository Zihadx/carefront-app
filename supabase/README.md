# CareFront database (M23)

Written for a real Supabase project. `auth.users`, `auth.uid()`, and the
`anon`/`authenticated`/`service_role` roles referenced throughout
`migrations/` are provided by the Supabase platform itself — nothing here
creates them.

## Applying this to a real project

```bash
supabase link --project-ref <your-project-ref>
supabase db push          # applies everything in migrations/, in order
```

`seed.sql` runs automatically on `supabase db reset`, or manually with:

```bash
psql "$DATABASE_URL" -f supabase/seed.sql
```

It's **generated**, not hand-written — regenerate it after changing demo
content in `src/data/practices.ts`, `service-details.ts`, or
`resource-details.ts`:

```bash
npm run db:generate-seed
```

For one real demo patient per practice (appointments, invoices, messages —
built from the exact same fixture `src/data/patient-demo.ts` already uses
for M22's Patient Portal), after the seed above has run:

```bash
npm run db:seed-demo-patients
```

That one needs `SUPABASE_SERVICE_ROLE_KEY` set (`.env.local`) — it creates
real `auth.users` rows through the Supabase Admin API, not raw SQL (see
the script's own header comment for why).

## What's intentionally not seeded

`leads`, `lead_events`, `ai_conversations`, `ai_messages`,
`analytics_events`, `notifications`, and `patient_documents` all start
empty on a fresh project — each represents something a real visitor,
patient, or staff member generates, not catalog content a seed should
invent.

## Testing RLS without the Supabase CLI / Docker

`scripts/rls-test/` is a lightweight local harness for exercising these
migrations and policies against a plain Postgres instance when the full
Supabase CLI stack isn't available. See its own README — it's dev tooling,
not part of the project a real Supabase instance needs.
