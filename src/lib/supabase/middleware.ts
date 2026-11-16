import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";

import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Refreshes the Supabase session cookie on every matched request — required
 * because Server Components can't write cookies themselves
 * (`lib/supabase/server.ts`), so `proxy.ts` is the one place guaranteed
 * to run before them and keep the cookie current.
 *
 * Fails open to "signed out" rather than throwing: an unconfigured
 * environment (no `.env.local` yet) or a genuine Supabase outage both
 * degrade to visitor-level access on `/patient`/`/admin` — never a
 * site-wide 500 from middleware, which runs on effectively every request.
 */
export async function updateSession(request: NextRequest): Promise<{ response: NextResponse; user: User | null }> {
  let response = NextResponse.next({ request });

  if (!isSupabaseConfigured()) {
    return { response, user: null };
  }

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    return { response, user };
  } catch {
    return { response, user: null };
  }
}
