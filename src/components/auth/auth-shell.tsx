"use client";

import Link from "next/link";

import { Heading, Text } from "@/components/ui/typography";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * The shared shell for every `/auth/*` screen (brief §55: "keep the UI
 * minimal... should feel like part of CareFront, not a generic SaaS login
 * template"). One card, the practice's own wordmark rather than a generic
 * logo mark, and nothing else competing with the form.
 */
export function AuthShell({
  eyebrow,
  title,
  intro,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { practice } = useCurrentPractice();

  return (
    <main className="flex flex-1 items-center justify-center bg-surface px-6 py-16 sm:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="font-display text-lg font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm"
          >
            {practice.name}
          </Link>
        </div>

        <div className="rounded-lg border border-border bg-background p-8">
          <p className="text-xs font-medium uppercase tracking-wide text-accent">{eyebrow}</p>
          <Heading size="xl" as="h1" className="mt-2">
            {title}
          </Heading>
          {intro && (
            <Text size="sm" tone="muted" className="mt-2">
              {intro}
            </Text>
          )}
          <div className="mt-6">{children}</div>
        </div>

        {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
      </div>
    </main>
  );
}
