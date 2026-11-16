import "server-only";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getUserRole, type Role } from "@/lib/auth/roles";

export interface AuthUser {
  id: string;
  email: string;
  /** Display-only, from `user_metadata.full_name` — fine for a greeting, never for an authorization decision (see `roles.ts`). */
  name: string | null;
  role: Role | null;
}

/**
 * Reads the current session for use in a Server Component, Server Action,
 * or Route Handler. Returns `null` for a genuine visitor *and* for an
 * unconfigured environment — the two are indistinguishable to a caller by
 * design, so nothing downstream needs its own "is Supabase even set up"
 * branch.
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return null;
  const fullName = user.user_metadata?.full_name;
  return {
    id: user.id,
    email: user.email,
    name: typeof fullName === "string" && fullName.trim() ? fullName.trim() : null,
    role: getUserRole(user),
  };
}

/**
 * The conceptual API the brief asks for (§55) — `requireAuth`, `requireRole`,
 * and the per-role convenience wrappers below. Each redirects rather than
 * throwing: called at the top of a Server Component, a `redirect()` during
 * render is exactly how Next.js expects a page to bail out before rendering
 * anything a visitor shouldn't see.
 */
export async function requireAuth(nextPath?: string): Promise<AuthUser> {
  const user = await getAuthUser();
  if (!user) {
    const suffix = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirect(`/auth/sign-in${suffix}`);
  }
  return user;
}

export async function requireRole(roles: Role[], nextPath?: string): Promise<AuthUser> {
  const user = await requireAuth(nextPath);
  if (!user.role || !roles.includes(user.role)) {
    redirect("/not-authorized");
  }
  return user;
}

export function requirePatient(nextPath?: string) {
  // Admins are treated as superusers throughout this app (a real deployment
  // may narrow this), so every `require*` role wrapper allows "admin" too.
  return requireRole(["patient", "admin"], nextPath);
}
export function requireStaff(nextPath?: string) {
  return requireRole(["staff", "admin"], nextPath);
}
export function requireProvider(nextPath?: string) {
  return requireRole(["provider", "admin"], nextPath);
}
export function requireAdmin(nextPath?: string) {
  return requireRole(["admin"], nextPath);
}
