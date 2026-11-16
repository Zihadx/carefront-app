import "server-only";

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client for Server Components, Server Actions, and
 * Route Handlers — reads/writes the session through Next's cookie store,
 * `@supabase/ssr`'s documented pattern for the App Router.
 *
 * Server Components are only allowed to *read* cookies, not write them, so
 * `setAll` is wrapped in a try/catch here. That's safe because the actual
 * cookie write always happens from somewhere that *can* write — a Server
 * Action, a Route Handler, or `proxy.ts`'s own session refresh — every
 * request passes through `proxy.ts` first, so the cookie is never
 * missed, only occasionally written a request later than a Server Component
 * alone could manage.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Called from a Server Component — expected and harmless.
          }
        },
      },
    }
  );
}

/**
 * Service-role client — bypasses Row Level Security entirely and is never
 * bound to a visitor's session or cookies. Used in exactly one place this
 * milestone: `signUpAction`, to set a brand-new patient's `app_metadata.role`,
 * a write the anon/browser client is deliberately unable to make (see
 * `src/lib/auth/roles.ts` for why that matters). `import "server-only"`
 * above makes it a build error for this file — and this key — to ever end
 * up in a client bundle.
 */
export function createAdminClient() {
  return createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
