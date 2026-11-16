import "server-only";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

/**
 * Server-side catalog reads — public content (practices, locations,
 * providers, services), no auth required, same tables the public site
 * will eventually read instead of `src/data/practices.ts` once content
 * management (M24+) needs them to be editable. The app doesn't call these
 * yet (M23's own scope boundary: establish the foundation, don't migrate
 * working pages off static config this milestone) — this is the shape
 * that migration will use.
 *
 * Every row from Supabase is parsed with Zod before being handed back,
 * the same "validate at the boundary" discipline the rest of this project
 * applies to form input — a row from the database is still external input
 * to this function's caller, not a value this module can assume is shaped
 * correctly just because it came from "our own" table.
 */

const practiceRowSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  specialty: z.string(),
  tagline: z.string().nullable(),
  phone: z.string(),
  email: z.string().nullable(),
  investment_note: z.string(),
});
export type PracticeRow = z.infer<typeof practiceRowSchema>;

export async function getPracticeBySlug(slug: string): Promise<PracticeRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("practices")
    .select("id, slug, name, specialty, tagline, phone, email, investment_note")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`getPracticeBySlug failed: ${error.message}`);
  if (!data) return null;
  return practiceRowSchema.parse(data);
}

const locationRowSchema = z.object({
  id: z.string().uuid(),
  practice_id: z.string().uuid(),
  name: z.string(),
  address_line: z.string(),
  city: z.string(),
  hours_note: z.string(),
  phone: z.string().nullable(),
});
export type LocationRow = z.infer<typeof locationRowSchema>;

export async function getLocationsForPractice(practiceId: string): Promise<LocationRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("locations")
    .select("id, practice_id, name, address_line, city, hours_note, phone")
    .eq("practice_id", practiceId);

  if (error) throw new Error(`getLocationsForPractice failed: ${error.message}`);
  return z.array(locationRowSchema).parse(data ?? []);
}

const serviceRowSchema = z.object({
  id: z.string().uuid(),
  practice_id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  starting_investment: z.string().nullable(),
});
export type ServiceRow = z.infer<typeof serviceRowSchema>;

export async function getServicesForPractice(practiceId: string): Promise<ServiceRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, practice_id, slug, name, description, starting_investment")
    .eq("practice_id", practiceId);

  if (error) throw new Error(`getServicesForPractice failed: ${error.message}`);
  return z.array(serviceRowSchema).parse(data ?? []);
}
