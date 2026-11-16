import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * PKCE callback for Supabase's email links — sign-up confirmation and
 * password-reset both redirect here with a `code` param, which this
 * exchanges for a real session before continuing on to wherever the
 * original action pointed (`next`). A Route Handler, not a Server
 * Component, because it needs to *write* the session cookie
 * (`lib/supabase/server.ts`'s `createClient` — Server Components can only
 * read).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";

  if (code && isSupabaseConfigured()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
  }

  return NextResponse.redirect(`${origin}/auth/sign-in?error=${encodeURIComponent("That link isn't valid or has expired.")}`);
}
