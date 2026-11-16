import "server-only";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { leadQualificationSchema, type LeadQualification } from "@/lib/validation/lead";

/**
 * Lead capture — the real insert the M17 AI Lead Qualification dialog will
 * call once it's wired to this backend instead of only dispatching to
 * `leads-slice.ts` (Redux, this-session-only). Reuses
 * `leadQualificationSchema` (M17) rather than a second, parallel schema —
 * the same input validation already written for the form is exactly what
 * the write to `leads` needs to validate against, so it's imported, not
 * redefined. `anon` can insert (brief M17: no account required) but can
 * never read leads back — enforced by RLS (`leads` table policies in
 * `supabase/migrations/20260301001100_rls.sql`), not by this function
 * choosing not to expose a read path.
 */
export async function createLead(practiceId: string, input: LeadQualification): Promise<{ id: string }> {
  const parsed = leadQualificationSchema.parse(input);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .insert({
      practice_id: practiceId,
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      contact_method: parsed.contactMethod,
      timeframe: parsed.timeframe,
      financing_interest: parsed.financingInterest,
      notes: parsed.notes ?? null,
    })
    .select("id")
    .single();

  if (error) throw new Error(`createLead failed: ${error.message}`);
  return z.object({ id: z.string().uuid() }).parse(data);
}
