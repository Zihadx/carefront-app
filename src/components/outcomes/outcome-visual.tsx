"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

import { chartAxis, chartTooltip } from "@/lib/chart-theme";
import type { OutcomeSummary } from "@/types/practice";

/**
 * Renders whichever abstract representation the outcome's data supports —
 * a before/after split, an improvement bar, or a progress line — never a
 * photograph. Fabricating "before/after" images of a face or body for a
 * fictional patient would present invented content as clinical evidence,
 * which is a materially more serious problem than a generic stock photo
 * (brief §23/§28 — never fabricate outcomes).
 *
 * `compact` renders a shorter version for card contexts; the full version
 * is used on the case-detail page.
 */
export function OutcomeVisual({
  outcome,
  compact = false,
}: {
  outcome: OutcomeSummary;
  compact?: boolean;
}) {
  if (outcome.beforeAfterVisual) {
    return (
      <div className={`grid grid-cols-2 gap-1.5 ${compact ? "h-28" : "h-48"}`}>
        <div className="flex flex-col items-center justify-end gap-2 rounded-md bg-muted pb-3">
          <span className="text-xs font-medium text-muted-foreground">
            {outcome.beforeAfterVisual.beforeLabel}
          </span>
        </div>
        <div className="flex flex-col items-center justify-end gap-2 rounded-md bg-accent-soft pb-3">
          <span className="text-xs font-medium text-accent-soft-foreground">
            {outcome.beforeAfterVisual.afterLabel}
          </span>
        </div>
      </div>
    );
  }

  if (outcome.resultMetric) {
    const { label, before, after } = outcome.resultMetric;
    return (
      <div className={compact ? "" : "py-2"}>
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{label}</span>
          <span>Illustrative scale</span>
        </div>
        <BarRow label="Before" value={before} tone="muted" />
        <BarRow label="After" value={after} tone="accent" />
      </div>
    );
  }

  if (outcome.progressSeries) {
    return (
      <div className={compact ? "h-28" : "h-48"}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={outcome.progressSeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={chartAxis.tick}
              stroke={chartAxis.stroke}
            />
            <YAxis hide domain={[0, 100]} />
            {!compact && <Tooltip {...chartTooltip} />}
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--accent)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--accent)", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // Narrative-only fallback for specialties without a dedicated visual
  // treatment (e.g. a private medical clinic's "Patient Outcome Stories").
  return null;
}

function BarRow({ label, value, tone }: { label: string; value: number; tone: "muted" | "accent" }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="w-12 shrink-0 text-xs text-muted-foreground">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full ${tone === "accent" ? "bg-accent" : "bg-border"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
