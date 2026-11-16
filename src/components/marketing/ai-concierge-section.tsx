"use client";

import Link from "next/link";

import { Section } from "@/components/marketing/section";
import { Text } from "@/components/ui/typography";
import { useConciergeActions } from "@/lib/ai/use-concierge-actions";
import { QUICK_ACTIONS } from "@/lib/ai/mock-concierge";

/**
 * AI Concierge preview (brief §26/§27) on a dark surface — one of the
 * sparing premium-emphasis uses the design system reserves dark for.
 *
 * Opens with "How can we help you today?" rather than generic chatbot
 * greeting, per §27. Clicking a quick action opens the concierge (M13)
 * and sends that action as the first message, via the same
 * `useConciergeActions` hook the conversation panel itself uses — so this
 * preview and the real panel never drift into two implementations.
 */
export function AiConciergeSection() {
  const { sendQuickAction } = useConciergeActions();

  return (
    <Section
      dark
      eyebrow="CareFront AI"
      heading="How can we help you today?"
      intro="A concierge that helps you find the right service, understand your options, and take the next step — not a replacement for clinical advice."
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-wrap gap-2.5">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => sendQuickAction(action)}
              className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50 hover:bg-muted/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {action}
            </button>
          ))}
        </div>

        <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <Text size="sm" tone="muted">
            CareFront AI helps with navigation and practice information — services, pricing,
            financing, policies, and booking. It does not diagnose, prescribe, or give medical
            conclusions, and it escalates to a member of the care team when a question needs
            clinical judgement.
          </Text>
          <Text size="sm" tone="muted" className="mt-4">
            If you’re experiencing a medical emergency, call your local emergency number rather
            than using this assistant.
          </Text>
          <Link
            href="/search"
            className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Or search common questions →
          </Link>
        </div>
      </div>
    </Section>
  );
}
