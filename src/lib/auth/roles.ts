import type { User } from "@supabase/supabase-js";

/**
 * The role model (brief §55): Visitor isn't a stored role at all — it's
 * simply "no session." Everything below only ever applies to an
 * authenticated user.
 */
export const ROLES = ["patient", "staff", "provider", "admin"] as const;
export type Role = (typeof ROLES)[number];

function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

/**
 * Reads a user's role from `app_metadata` — never `user_metadata`. This is
 * the one line in the whole auth system that actually enforces "users must
 * never gain permissions merely because the client sends a role" (brief
 * §55): `user_metadata` can be updated by the signed-in user themselves via
 * the anon/browser client (e.g. `supabase.auth.updateUser()`), so trusting
 * it here would let anyone self-promote to admin. `app_metadata` can only
 * be written with the service-role key (`createAdminClient`,
 * `lib/supabase/server.ts`) — a key that never reaches the browser — so it's
 * the only place a role can safely live.
 *
 * A user with no role set (or a corrupted/unrecognized value) resolves to
 * `null`, not a default — `requireRole` then denies rather than guessing.
 */
export function getUserRole(user: User | null | undefined): Role | null {
  if (!user) return null;
  const role = user.app_metadata?.role;
  return isRole(role) ? role : null;
}
