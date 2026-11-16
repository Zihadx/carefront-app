"use client";

import { Section } from "@/components/marketing/section";
import { Text } from "@/components/ui/typography";
import { OutcomeCard } from "@/components/outcomes/outcome-card";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * The universal Outcomes module (brief §23) — the heading renames itself
 * per specialty ("Before / After", "Treatment Results", "Functional
 * Progress") via `terminology.outcomesLabel`, and each `OutcomeCard`
 * renders whichever abstract representation the specialty calls for (M09):
 * a before/after split, an improvement bar, or a progress line.
 */
export function OutcomesSection() {
  const { practice, terminology } = useCurrentPractice();

  const serviceName = (serviceId: string) =>
    practice.services.find((s) => s.id === serviceId)?.name ?? serviceId;

  return (
    <Section
      eyebrow={terminology.outcomesLabel}
      heading="What care can look like"
      intro="A few illustrative cases showing the goal someone came in with, how long care took, and what changed."
      link={{ label: "View all results", href: "/results" }}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {practice.outcomes.map((outcome) => (
          <OutcomeCard
            key={outcome.id}
            outcome={outcome}
            serviceName={serviceName(outcome.serviceId)}
          />
        ))}
      </div>
      <Text size="xs" tone="muted" className="mt-6">
        Illustrative demo cases. Individual results vary, and nothing here is a guarantee of
        outcome.
      </Text>
    </Section>
  );
}
