"use client";

import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase/client";
import { getUserRole, type Role } from "@/lib/auth/roles";

export interface ClientAuthUser {
  id: string;
  email: string;
  role: Role | null;
}

/**
 * Client-side session state — for header chrome only (`AccountMenu`,
 * `MobileNav`). Deliberately *not* read anywhere in the server render tree
 * (the root layout, in particular): `cookies()` is a Next.js "dynamic API,"
 * and reading it from a Server Component that wraps every route — a root
 * layout always does — forces the *entire site* to render dynamically on
 * every request, discarding the static prerendering every public page from
 * M01–M20 relies on. (Verified: building with real-looking Supabase env
 * vars present turned every route from `○ Static` to `ƒ Dynamic` the moment
 * the root layout called the server session read — reverted in favor of
 * this hook, which re-confirmed `○ Static` across the board.)
 *
 * The trade is a brief "Sign in" flash before hydration resolves the real
 * session, in exchange for keeping every unauthenticated page static. The
 * one thing that actually needs a secure, cookie-backed check —
 * `/patient` and `/admin`'s real gate — still uses `requirePatient()`/
 * `requireStaff()` (`lib/auth/session.ts`) server-side, which only makes
 * those two routes dynamic, not the rest of the site.
 */
export function useAuthUser() {
  const [user, setUser] = useState<ClientAuthUser | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return;
    }

    const supabase = createClient();
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const u = data.user;
      setUser(u?.email ? { id: u.id, email: u.email, role: getUserRole(u) } : null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      setUser(u?.email ? { id: u.id, email: u.email, role: getUserRole(u) } : null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return user;
}
