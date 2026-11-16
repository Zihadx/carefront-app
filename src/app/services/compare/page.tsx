"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

const FIELDS: { label: string; render: (s: ReturnType<typeof resolve>[number]) => string }[] = [
  { label: "Category", render: (s) => s.categoryName },
  { label: "What it's for", render: (s) => s.service.description },
  { label: "Patient goal it addresses", render: (s) => s.service.patientGoal },
  {
    label: "Starting investment",
    render: (s) => s.service.startingInvestment ?? "Confirmed at consultation",
  },
];

function resolve(slugs: string[], practice: ReturnType<typeof useCurrentPractice>["practice"]) {
  return slugs
    .map((slug) => practice.services.find((s) => s.slug === slug))
    .filter((s) => s !== undefined)
    .map((service) => ({
      service,
      categoryName: practice.serviceCategories.find((c) => c.id === service.categoryId)?.name ?? "",
    }));
}

function CompareContent() {
  const searchParams = useSearchParams();
  const { practice, terminology } = useCurrentPractice();

  const slugs = (searchParams.get("ids") ?? "").split(",").filter(Boolean);
  const rows = resolve(slugs, practice);

  if (rows.length < 2) {
    return (
      <Container className="py-20">
        <EmptyState
          icon={SearchX}
          title="Nothing to compare yet."
          description="Pick two or more services from the practice you're viewing, or ask the AI Concierge to help you find options worth comparing."
          action={
            <Button asChild size="sm">
              <Link href="/services">Browse services</Link>
            </Button>
          }
        />
      </Container>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Compare options"
        title="Compare services"
        intro="A side-by-side look — the full detail page for each has more on how it works and what to expect."
      />
      <Container className="py-12 lg:py-16">
        {/* Desktop: side-by-side table. Mobile: stacked cards per brief §33's explicit instruction. */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="w-48 shrink-0" />
                {rows.map((r) => (
                  <th key={r.service.id} className="min-w-[220px] border-b border-border px-4 pb-4 text-left">
                    <Link
                      href={`/services/${r.service.slug}`}
                      className="font-display text-xl text-foreground hover:text-accent"
                    >
                      {r.service.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIELDS.map((field) => (
                <tr key={field.label} className="border-b border-border">
                  <th className="py-4 pr-4 text-left align-top text-sm font-medium text-muted-foreground">
                    {field.label}
                  </th>
                  {rows.map((r) => (
                    <td key={r.service.id} className="py-4 pr-4 align-top text-[0.9375rem] text-foreground">
                      {field.render(r)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-6 sm:hidden">
          {rows.map((r) => (
            <div key={r.service.id} className="border border-border p-5">
              <Link
                href={`/services/${r.service.slug}`}
                className="font-display text-xl text-foreground hover:text-accent"
              >
                {r.service.name}
              </Link>
              <dl className="mt-3 flex flex-col gap-3">
                {FIELDS.map((field) => (
                  <div key={field.label}>
                    <dt className="text-xs text-muted-foreground">{field.label}</dt>
                    <dd className="mt-0.5 text-sm text-foreground">{field.render(r)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/booking">{terminology.bookingCtaLabel}</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/services">Browse all services</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}

export default function CompareServicesPage() {
  return (
    <main>
      <Suspense fallback={<CompareLoadingFallback />}>
        <CompareContent />
      </Suspense>
    </main>
  );
}

function CompareLoadingFallback() {
  return (
    <Container className="py-14 lg:py-20">
      <Skeleton className="mb-3 h-8 w-1/2" />
      <Skeleton className="mb-8 h-5 w-2/3" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    </Container>
  );
}
