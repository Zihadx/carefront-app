"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { createClient, createAdminClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getUserRole } from "@/lib/auth/roles";
import {
  signInSchema,
  signUpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validation/auth";

export type AuthFormState = { error?: string; success?: string } | null;

const NOT_CONFIGURED: AuthFormState = {
  error: "Authentication isn't connected in this environment yet.",
};

/** Only ever redirect somewhere inside this app — never follow a `next` value off-site. */
function safePath(path: FormDataEntryValue | null): string | null {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//") ? path : null;
}

export async function signInAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check your details and try again." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.message };

  const next = safePath(formData.get("next"));
  const role = getUserRole(data.user);
  revalidatePath("/", "layout");
  redirect(next ?? (role && role !== "patient" ? "/admin" : "/patient"));
}

export async function signUpAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check your details and try again." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.name },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=${encodeURIComponent("/patient")}`,
    },
  });
  if (error) return { error: error.message };

  // Every public sign-up becomes a Patient — Staff/Provider/Admin accounts
  // are provisioned separately (out of band, by an administrator), never
  // self-selected on this form. See `src/lib/auth/roles.ts` for why
  // `app_metadata` — writable only with the service-role key below — is
  // the only place this can safely be set.
  //
  // The real `patients` row (M23) is created in the same step, scoped to
  // whichever practice was active on the sign-up form (`practiceSlug`,
  // a hidden field — see `sign-up-form.tsx`). `app_metadata.role` is what
  // `requirePatient()`/`proxy.ts` check (fast, JWT-only, no DB round trip);
  // `patients` is what RLS actually checks at the database layer. Both are
  // set here so the two layers never drift out of sync for a real sign-up.
  if (data.user) {
    try {
      const admin = createAdminClient();
      await admin.auth.admin.updateUserById(data.user.id, { app_metadata: { role: "patient" } });

      const practiceSlug = formData.get("practiceSlug");
      if (typeof practiceSlug === "string" && practiceSlug) {
        const { data: practiceRow } = await admin.from("practices").select("id").eq("slug", practiceSlug).maybeSingle();
        if (practiceRow) {
          await admin.from("patients").insert({ id: data.user.id, practice_id: practiceRow.id });
        }
      }
    } catch {
      // Best-effort: a missing role/patients row isn't a fail-open —
      // `requireRole` and every RLS policy below deny access until both
      // exist, they never assume. (Also expected, not just tolerated, in
      // this sandbox: there is no real `practices` table to query against
      // without a live Supabase project — see M23's own milestone report.)
    }
  }

  if (!data.session) {
    return { success: "Check your email to confirm your account, then sign in." };
  }

  revalidatePath("/", "layout");
  redirect("/patient");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
    revalidatePath("/", "layout");
  }
  redirect("/");
}

export async function forgotPasswordAction(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a valid email address." };
  }

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=${encodeURIComponent("/auth/reset-password")}`,
  });

  // Identical response whether or not the address has an account — telling
  // the caller only valid emails get a reset link would let anyone
  // enumerate registered patients.
  return { success: "If an account exists for that email, we've sent a reset link." };
}

export async function resetPasswordAction(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check your details and try again." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect("/patient");
}
