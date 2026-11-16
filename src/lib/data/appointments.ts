import "server-only";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

/**
 * Patient-scoped appointment reads/writes. No `patient_id` parameter here
 * is trusted as "whichever patient the caller claims" — every query below
 * runs through the authenticated Supabase client, so RLS (`appointments`
 * policies) is what actually limits a row set to the signed-in patient's
 * own rows, their assigned provider, or their practice's staff; this
 * module adds typed shape and Zod parsing on top, not the access control
 * itself. The one place M22's Patient Portal would start reading from
 * this instead of the static `patient-demo.ts` fixture.
 */

const appointmentRowSchema = z.object({
  id: z.string().uuid(),
  practice_id: z.string().uuid(),
  patient_id: z.string().uuid(),
  service_id: z.string().uuid().nullable(),
  provider_id: z.string().uuid().nullable(),
  location_id: z.string().uuid().nullable(),
  appointment_type: z.string(),
  scheduled_at: z.string(), // ISO timestamp as returned by PostgREST
  status: z.enum(["upcoming", "completed", "cancelled"]),
  reschedule_requested: z.boolean(),
});
export type AppointmentRow = z.infer<typeof appointmentRowSchema>;

/** Every appointment row RLS currently allows the caller to see — scoping (patient vs. provider vs. staff) happens entirely in the database, not here. */
export async function getVisibleAppointments(): Promise<AppointmentRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("appointments")
    .select(
      "id, practice_id, patient_id, service_id, provider_id, location_id, appointment_type, scheduled_at, status, reschedule_requested"
    )
    .order("scheduled_at", { ascending: true });

  if (error) throw new Error(`getVisibleAppointments failed: ${error.message}`);
  return z.array(appointmentRowSchema).parse(data ?? []);
}

/**
 * Flags an appointment as reschedule-requested. `.eq("id", appointmentId)`
 * alone would be unsafe to rely on for authorization — it's the RLS
 * UPDATE policy's `USING` clause (patient owns the row, or is practice
 * staff/the assigned provider) that actually prevents this from affecting
 * a row the caller doesn't own; without a matching row, Supabase returns
 * zero rows updated rather than an error, which is why this checks count.
 */
export async function requestReschedule(appointmentId: string): Promise<void> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("appointments")
    .update({ reschedule_requested: true })
    .eq("id", appointmentId)
    .select("id");

  if (error) throw new Error(`requestReschedule failed: ${error.message}`);
  if (!data || data.length === 0) {
    throw new Error("requestReschedule: no matching appointment (not found, or not visible to this account).");
  }
}
