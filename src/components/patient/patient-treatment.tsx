"use client";

import Link from "next/link";
import { ClipboardList } from "lucide-react";

import { cn } from "@/lib/utils";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { getPatientDemo } from "@/data/patient-demo";

/**
 * A lightweight care-plan view — service, stage, timeline, next step,
 * provider, and related reading. Deliberately not an EHR (brief M22): no
 * clinical notes, results, or anything more sensitive than a patient would
 * expect on a "where am I in my treatment" page.
 */
export function PatientTreatment() {
  const { practice } = useCurrentPractice();
  const plan = getPatientDemo(practice.id).carePlan;

  if (!plan) {
    return (
      <div className="max-w-3xl">
        <Display size="md" as="h1">
          Treatment
        </Display>
        <EmptyState
          icon={ClipboardList}
          title="No active care plan yet."
          description="Once you and your provider agree a plan, your progress will appear here."
          action={
            <Button asChild size="sm">
              <Link href="/services">Explore services</Link>
            </Button>
          }
          className="mt-8"
        />
      </div>
    );
  }

  const service = practice.services.find((s) => s.id === plan.serviceId);
  const provider = practice.providers.find((p) => p.id === plan.providerId);
  // Related reading reuses the Care Library (M18/M19) — the same resources
  // a visitor would find from this service's public page.
  const related = practice.resources.filter((r) => r.relatedServiceIds.includes(plan.serviceId)).slice(0, 3);

  return (
    <div className="max-w-3xl">
      <Display size="md" as="h1">
        Treatment
      </Display>

      <section className="mt-10">
        <p className="font-display text-2xl text-foreground">{service?.name}</p>
        <Text tone="muted" className="mt-1">
          {plan.stageLabel}
          {provider ? ` · ${provider.name}` : ""}
        </Text>
        <Text className="mt-4 max-w-2xl">{plan.summary}</Text>
      </section>

      <section aria-labelledby="timeline" className="mt-12">
        <Heading size="sm" as="h2" id="timeline" className="mb-4 text-muted-foreground">
          Timeline
        </Heading>
        <ol>
          {plan.timeline.map((step, i) => (
            <li
              key={step.label}
              aria-current={step.status === "current" ? "step" : undefined}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              {i < plan.timeline.length - 1 && (
                <span className="absolute left-[7px] top-5 h-full w-px bg-border" aria-hidden="true" />
              )}
              <span
                className={cn(
                  "relative mt-1 size-[15px] shrink-0 rounded-full border-2",
                  step.status === "complete" && "border-accent bg-accent",
                  step.status === "current" && "border-accent bg-background",
                  step.status === "upcoming" && "border-border bg-background"
                )}
                aria-hidden="true"
              />
              <div>
                <p className={cn("text-[0.9375rem]", step.status === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
                  {step.label}
                  <span className="sr-only">
                    {step.status === "complete" ? " (completed)" : step.status === "current" ? " (current step)" : " (upcoming)"}
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="next-step" className="mt-12">
        <Heading size="sm" as="h2" id="next-step" className="mb-2 text-muted-foreground">
          Your next step
        </Heading>
        <Text size="lg">{plan.nextStep}</Text>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="reading" className="mt-12">
          <Heading size="sm" as="h2" id="reading" className="mb-2 text-muted-foreground">
            Related reading
          </Heading>
          <ul>
            {related.map((r) => (
              <li key={r.id} className="border-t border-border last:border-b">
                <Link href={`/resources/${r.slug}`} className="block py-3 text-[0.9375rem] text-foreground hover:text-accent">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
