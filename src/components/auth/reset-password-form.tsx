"use client";

import { useActionState } from "react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { resetPasswordAction, type AuthFormState } from "@/app/auth/actions";

/**
 * Reached only after `/auth/callback` has already exchanged the emailed
 * link's code for a real (recovery) session — this form doesn't ask for an
 * email or the old password, it just sets a new one on the session that's
 * already active.
 */
export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(resetPasswordAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-2">
        <Label htmlFor="password">New password</Label>
        <Input id="password" name="password" type="password" required autoComplete="new-password" minLength={8} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="confirmPassword">Confirm new password</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          autoComplete="new-password"
          minLength={8}
        />
      </div>

      {state?.error && (
        <Text size="sm" tone="danger">
          {state.error}
        </Text>
      )}

      <Button type="submit" size="lg" disabled={isPending}>
        {isPending ? "Saving…" : "Save new password"}
      </Button>
    </form>
  );
}
