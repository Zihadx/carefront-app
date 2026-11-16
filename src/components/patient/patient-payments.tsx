"use client";

import { Receipt } from "lucide-react";

import { Display, Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { getPatientDemo } from "@/data/patient-demo";
import { hasOutstandingBalance } from "@/lib/patient-portal";

const STATUS_BADGE = {
  paid: { label: "Paid", variant: "success" },
  due: { label: "Due", variant: "warning" },
  overdue: { label: "Overdue", variant: "danger" },
} as const;

/**
 * Demo balances and invoices only. There's deliberately no "Pay now"
 * button: no payment processor exists (brief M22: "clearly treat demo data
 * as demo data"), and a button that appears to take money but doesn't
 * would be worse than none. A real payment flow arrives with real backend
 * infrastructure, not as a prototype control.
 */
export function PatientPayments() {
  const { practice } = useCurrentPractice();
  const record = getPatientDemo(practice.id);
  const { outstandingBalance, invoices } = record.payments;
  const due = hasOutstandingBalance(record);

  return (
    <div className="max-w-3xl">
      <Display size="md" as="h1">
        Payments
      </Display>

      <section aria-labelledby="balance" className="mt-10">
        <Heading size="sm" as="h2" id="balance" className="mb-2 text-muted-foreground">
          Outstanding balance
        </Heading>
        <p className="font-display text-5xl text-foreground">{outstandingBalance}</p>
        <Text tone="muted" className="mt-2">
          {due
            ? "You can pay at the front desk, or contact the practice to arrange another way."
            : "Nothing to pay — you're all settled up."}
        </Text>
      </section>

      <section aria-labelledby="history" className="mt-14">
        <Heading size="sm" as="h2" id="history" className="mb-2 text-muted-foreground">
          Invoices &amp; receipts
        </Heading>
        {invoices.length > 0 ? (
          <ul>
            {invoices.map((inv) => (
              <li
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-4 last:border-b"
              >
                <div>
                  <p className="text-[0.9375rem] text-foreground">{inv.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{inv.dateLabel}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[0.9375rem] text-foreground">{inv.amount}</span>
                  <Badge variant={STATUS_BADGE[inv.status].variant}>{STATUS_BADGE[inv.status].label}</Badge>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={Receipt} title="No invoices yet." description="Invoices and receipts will appear here after your visits." />
        )}
      </section>
    </div>
  );
}
