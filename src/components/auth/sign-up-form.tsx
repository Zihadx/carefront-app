"use client";

import { useActionState } from "react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { signUpAction, type AuthFormState } from "@/app/auth/actions";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(signUpAction, null);
  // Which practice a new CareFront account belongs to (M23: `patients.practice_id`
  // is not null — see that table's own comment) is whichever practice the
  // demo switcher has active at sign-up, the same way a booking is implicitly
  // scoped to the active practice. A hidden field, not a visible choice: the
  // person isn't picking a practice, they're already on one.
  const { practice } = useCurrentPractice();

  if (state?.success) {
    return (
      <Text size="sm" tone="default">
        {state.success}
      </Text>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <input type="hidden" name="practiceSlug" value={practice.slug} />
      <div className="grid gap-2">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" type="text" required autoComplete="name" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required autoComplete="new-password" minLength={8} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="confirmPassword">Confirm password</Label>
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
        {isPending ? "Creating account…" : "Create account"}
      </Button>

      <Text size="xs" tone="muted">
        This is a fictional demo practice — no real account or medical information is created.
      </Text>
    </form>
  );
}
