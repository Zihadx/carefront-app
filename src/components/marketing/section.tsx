import Link from "next/link";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Display, Text } from "@/components/ui/typography";

interface SectionProps {
  /** Small label above the heading. Sets context without competing for attention. */
  eyebrow?: string;
  heading: string;
  intro?: string;
  /** Optional "see everything" link, rendered top-right on wide viewports. */
  link?: { label: string; href: string };
  /** Applies the dark-surface token scope (brief §08 — used sparingly). */
  dark?: boolean;
  className?: string;
  containerWidth?: "standard" | "wide";
  children: React.ReactNode;
}

/**
 * Shared vertical rhythm + heading treatment for homepage sections. Keeps
 * spacing consistent without every section re-deciding it, while leaving
 * the *inside* of each section free to use its own layout — the brief
 * (§10/§18) explicitly warns against every section looking identical.
 */
export function Section({
  eyebrow,
  heading,
  intro,
  link,
  dark = false,
  className,
  containerWidth = "standard",
  children,
}: SectionProps) {
  return (
    <section
      data-surface={dark ? "dark" : undefined}
      className={cn("border-b border-border py-16 lg:py-24", dark && "border-b-0", className)}
    >
      <Container width={containerWidth}>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-medium tracking-wide text-muted-foreground">
                {eyebrow}
              </p>
            )}
            <Display size="md" as="h2">
              {heading}
            </Display>
            {intro && (
              <Text tone="muted" className="mt-4 max-w-xl">
                {intro}
              </Text>
            )}
          </div>
          {link && (
            <Link
              href={link.href}
              className="shrink-0 rounded-sm text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {link.label}
            </Link>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
