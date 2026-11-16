"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Text } from "@/components/ui/typography";
import type { ServiceSummary } from "@/types/practice";

const TERM_OPTIONS = [6, 12, 24, 36];

/** Pulls the first number out of a string like "From $3,400" or "From $120 per session". */
function parseLeadingAmount(value: string | undefined): number | null {
  if (!value) return null;
  const match = value.replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

/**
 * Illustrative financing calculator (brief §35). Deliberately the simplest
 * honest math — cost divided evenly across a term, no invented interest
 * rate or credit assessment, since neither would be real. The disclaimer
 * is rendered unconditionally alongside the result, never behind an
 * interaction the person might skip.
 */
export function FinancingCalculator({ services }: { services: ServiceSummary[] }) {
  const [serviceId, setServiceId] = useState<string>("");
  const [cost, setCost] = useState<string>("");
  const [months, setMonths] = useState<number>(12);

  const selectedService = services.find((s) => s.id === serviceId);

  const handleServiceChange = (id: string) => {
    setServiceId(id);
    const service = services.find((s) => s.id === id);
    const parsed = parseLeadingAmount(service?.startingInvestment);
    if (parsed) setCost(String(parsed));
  };

  const monthlyEstimate = useMemo(() => {
    const numeric = Number(cost);
    if (!numeric || numeric <= 0) return null;
    return numeric / months;
  }, [cost, months]);

  return (
    <div className="border border-border bg-surface p-7 lg:p-9">
      <div className="mb-6 flex items-center gap-2.5">
        <Calculator className="size-5 text-accent" aria-hidden="true" />
        <Text size="sm" weight="medium">
          Estimate a monthly payment
        </Text>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="calc-service">Service (optional)</Label>
          <Select value={serviceId} onValueChange={handleServiceChange}>
            <SelectTrigger id="calc-service">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="calc-cost">Estimated treatment cost</Label>
          <Input
            id="calc-cost"
            type="number"
            inputMode="decimal"
            min={0}
            placeholder="e.g. 2400"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="calc-term">Term length</Label>
          <div className="flex flex-wrap gap-2">
            {TERM_OPTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setMonths(term)}
                aria-pressed={months === term}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  months === term
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {term} months
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedService && !selectedService.startingInvestment && (
        <Text size="sm" tone="muted" className="mt-5">
          {selectedService.name} doesn’t have a published starting price — enter a figure above to
          see a sample monthly payment.
        </Text>
      )}

      <div className="mt-7 border-t border-border pt-6">
        {monthlyEstimate ? (
          <p className="font-display text-3xl text-foreground">
            ${monthlyEstimate.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            <span className="text-base font-normal text-muted-foreground"> / month</span>
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a cost above to see an estimated monthly payment.
          </p>
        )}
        <Text size="xs" tone="muted" className="mt-3">
          Estimate only. This is not a financing offer, application, or guarantee of approval or
          terms — actual payments depend on the financing partner, term, and your eligibility.
        </Text>
      </div>
    </div>
  );
}
