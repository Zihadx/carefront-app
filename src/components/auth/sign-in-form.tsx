"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { signInAction, type AuthFormState } from "@/app/auth/actions";

export function SignInForm({ defaultNext, initialError }: { defaultNext?: string; initialError?: string }) {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(
    signInAction,
    initialError ? { error: initialError } : null
  );

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {defaultNext && <input type="hidden" name="next" value={defaultNext} />}

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/auth/forgot-password" className="text-xs text-muted-foreground hover:text-foreground">
            Forgot password?
          </Link>
        </div>
        <Input id="password" name="password" type="password" required autoComplete="current-password" />
      </div>

      {state?.error && (
        <Text size="sm" tone="danger">
          {state.error}
        </Text>
      )}

      <Button type="submit" size="lg" disabled={isPending}>
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
