"use client";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { ResourceBrowser } from "@/components/resources/resource-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ResourcesPage() {
  const { practice } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Care Library"
        title="Guides, stories, and answers"
        intro="Everything here is written to help you understand your options — none of it replaces a proper consultation."
      />
      <Container className="py-12 lg:py-16">
        <ResourceBrowser resources={practice.resources} categories={practice.resourceCategories} />
      </Container>
    </main>
  );
}
