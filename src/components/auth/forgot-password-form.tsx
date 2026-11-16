"use client";

import { useActionState } from "react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { forgotPasswordAction, type AuthFormState } from "@/app/auth/actions";

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(forgotPasswordAction, null);

  if (state?.success) {
    return (
      <Text size="sm" tone="default">
        {state.success}
      </Text>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      {state?.error && (
        <Text size="sm" tone="danger">
          {state.error}
        </Text>
      )}

      <Button type="submit" size="lg" disabled={isPending}>
        {isPending ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}
