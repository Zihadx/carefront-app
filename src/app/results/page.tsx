"use client";

import { Container } from "@/components/ui/container";
import { Text } from "@/components/ui/typography";
import { PageHeader } from "@/components/layout/page-header";
import { OutcomeBrowser } from "@/components/outcomes/outcome-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ResultsPage() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Real plans, real timelines"
        title={terminology.outcomesLabel}
        intro="A few illustrative cases showing the goal someone came in with, how long care took, and what changed."
      />

      <Container className="py-12 lg:py-16">
        <OutcomeBrowser outcomes={practice.outcomes} services={practice.services} />
        <Text size="xs" tone="muted" className="mt-10">
          Illustrative demo cases shown for demonstration purposes only. These are fictional and
          do not represent real patients. Individual results vary, and nothing here is a
          guarantee of outcome.
        </Text>
      </Container>
    </main>
  );
}
