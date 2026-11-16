"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client. Nothing in this milestone's UI calls this
 * yet — every form here submits through a Server Action (`app/auth/actions.ts`)
 * so the session cookie is set server-side in one place — but it's the
 * documented entry point a future client-side auth-state listener (e.g. the
 * Patient Portal's live session refresh in M22) would use, per
 * `@supabase/ssr`'s standard pattern.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
