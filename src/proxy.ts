import { NextResponse, type NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/middleware";
import { getUserRole } from "@/lib/auth/roles";

/**
 * Route protection for `/patient/*` and `/admin/*` (brief §55). The
 * `matcher` below keeps this middleware from running on every one of the
 * site's public routes — cost and blast radius are both scoped to exactly
 * the two prefixes that need gating.
 *
 * This is deliberately not the *only* check: `requirePatient()`/
 * `requireStaff()` etc. (`src/lib/auth/session.ts`) run again inside the
 * page itself. Middleware can be bypassed by route-matcher edge cases or
 * simply misconfigured; the page-level check is what actually enforces
 * authorization, this is the fast path that avoids rendering anything for
 * the common case.
 */
export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname } = request.nextUrl;

  const isPatientRoute = pathname.startsWith("/patient");
  const isAdminRoute = pathname.startsWith("/admin");
  if (!isPatientRoute && !isAdminRoute) {
    return response;
  }

  if (!user) {
    const signInUrl = new URL("/auth/sign-in", request.url);
    signInUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(signInUrl);
  }

  const role = getUserRole(user);
  // Admins are treated as superusers throughout — see the same reasoning
  // in `requireStaff`/`requireProvider`/`requireAdmin`.
  const allowed = isAdminRoute
    ? role === "staff" || role === "provider" || role === "admin"
    : role === "patient" || role === "admin";

  if (!allowed) {
    return NextResponse.redirect(new URL("/not-authorized", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/patient/:path*", "/admin/:path*"],
};
