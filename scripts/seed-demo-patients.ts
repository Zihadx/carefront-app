/**
 * Creates one real demo patient per practice against a live Supabase
 * project — `patients`, `appointments`, `invoices`, `message_threads`, and
 * `patient_messages`, all generated from the exact same fixture M22
 * already built (`src/data/patient-demo.ts`), so the Patient Portal's demo
 * content and the database's demo content are one source of truth, not two
 * that could drift apart.
 *
 * Not run automatically, and not run in this project's own CI/build: it
 * needs real Supabase credentials (`NEXT_PUBLIC_SUPABASE_URL`,
 * `SUPABASE_SERVICE_ROLE_KEY`) to create real `auth.users` rows through the
 * Admin API — `supabase.auth.admin.createUser()`, the officially
 * documented way to do this, deliberately not a raw SQL insert into
 * `auth.users` (see `supabase/seed.sql`'s own header comment for why that
 * would be fragile). `supabase/seed.sql` must already have been applied
 * (it creates the practices/providers/locations/services this script
 * references by slug).
 *
 * Run: npx tsx scripts/seed-demo-patients.ts
 *
 * The password below is fixed and public *on purpose* — these are
 * throwaway demo accounts for a fictional practice, meant to be signed
 * into for a walkthrough, not real patient accounts.
 */
import { createClient } from "@supabase/supabase-js";

import { PATIENT_DEMO } from "../src/data/patient-demo";
import { PRACTICES } from "../src/data/practices";

const DEMO_PASSWORD = "CareFrontDemo123!";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Set it in .env.local (see .env.example) before running this script.`);
  }
  return value;
}

async function main() {
  const url = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
  const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");
  const admin = createClient(url, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });

  for (const practice of PRACTICES) {
    const demo = PATIENT_DEMO[practice.id];
    if (!demo) continue;

    const email = `demo+${practice.slug}@carefront.example`;
    console.log(`\n── ${practice.name} (${email}) ──`);

    const { data: practiceRow, error: practiceError } = await admin
      .from("practices")
      .select("id")
      .eq("slug", practice.slug)
      .single();
    if (practiceError || !practiceRow) {
      throw new Error(`Practice "${practice.slug}" not found — run \`supabase db reset\` / apply seed.sql first.`);
    }
    const practiceId = practiceRow.id as string;

    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email,
      password: DEMO_PASSWORD,
      email_confirm: true,
      app_metadata: { role: "patient" },
    });
    if (createError) {
      console.log(`  skipped (${createError.message}) — likely already exists`);
      continue;
    }
    const userId = created.user.id;

    await admin.from("patients").insert({ id: userId, practice_id: practiceId, full_name: "Demo Patient" });

    // `patient-demo.ts`'s ids ("hana-petrova", "riverside") are the TS
    // fixture's own ids, not database UUIDs — resolve each one to a real
    // row by looking up the matching TS summary first to get its *name*
    // (providers/locations don't have a `slug` column services do), then
    // querying the seeded database for that name within this practice.
    // Practice-scoped names are unique in the seed data, so this is a
    // reliable match, not a heuristic.
    const lookupByColumn = async (table: string, column: string, value: string) => {
      const { data } = await admin.from(table).select("id").eq("practice_id", practiceId).eq(column, value).maybeSingle();
      return data?.id as string | undefined;
    };

    for (const appt of demo.appointments) {
      const providerName = practice.providers.find((p) => p.id === appt.providerId)?.name;
      const locationName = practice.locations.find((l) => l.id === appt.locationId)?.name;

      const [serviceId, providerId, locationId] = await Promise.all([
        lookupByColumn("services", "slug", appt.serviceId),
        providerName ? lookupByColumn("providers", "name", providerName) : Promise.resolve(undefined),
        locationName ? lookupByColumn("locations", "name", locationName) : Promise.resolve(undefined),
      ]);

      await admin.from("appointments").insert({
        practice_id: practiceId,
        patient_id: userId,
        service_id: serviceId ?? null,
        provider_id: providerId ?? null,
        location_id: locationId ?? null,
        appointment_type: appt.appointmentType,
        // The fixture's `dateLabel`/`time` (e.g. "Tue, Oct 14, 2026" /
        // "10:30 AM") are pre-formatted display strings, not parseable
        // dates — deliberately, same reasoning as every other
        // pre-formatted field in `lib/validation/patient.ts`. There's no
        // reliable way to recover a real timestamp from them, so this
        // seeds "now" as a clearly-a-placeholder value rather than
        // guessing; update it by hand after seeding if a specific demo
        // date matters for a walkthrough.
        scheduled_at: new Date().toISOString(),
        status: appt.status,
      });
    }

    for (const inv of demo.payments.invoices) {
      await admin.from("invoices").insert({
        practice_id: practiceId,
        patient_id: userId,
        label: inv.label,
        amount_cents: Math.round(parseFloat(inv.amount.replace(/[^0-9.]/g, "")) * 100),
        status: inv.status,
      });
    }

    for (const thread of demo.messageThreads) {
      const { data: threadRow } = await admin
        .from("message_threads")
        .insert({ practice_id: practiceId, patient_id: userId, subject: thread.subject })
        .select("id")
        .single();
      if (!threadRow) continue;
      for (const message of thread.messages) {
        await admin
          .from("patient_messages")
          .insert({ thread_id: threadRow.id, sender: message.from, body: message.body });
      }
    }

    console.log(`  created patient ${userId} with ${demo.appointments.length} appointments`);
  }

  console.log(`\nDone. Demo patients can sign in with password: ${DEMO_PASSWORD}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
