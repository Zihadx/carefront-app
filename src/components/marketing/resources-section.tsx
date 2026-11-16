"use client";

import { Section } from "@/components/marketing/section";
import { ResourceCard } from "@/components/resources/resource-card";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Care Library teaser (brief §18/§37), the section homepage's structure
 * always called for but had nothing to preview until the Care Library
 * itself existed (M18).
 */
export function ResourcesSection() {
  const { practice } = useCurrentPractice();

  const categoryName = (categoryId: string) =>
    practice.resourceCategories.find((c) => c.id === categoryId)?.name;

  return (
    <Section
      eyebrow="Care Library"
      heading="Guides, stories, and answers"
      intro="A few places to start if you’d like to read before you talk to anyone."
      link={{ label: "Browse the library", href: "/resources" }}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {practice.resources.slice(0, 3).map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            categoryName={categoryName(resource.categoryId)}
          />
        ))}
      </div>
    </Section>
  );
}
