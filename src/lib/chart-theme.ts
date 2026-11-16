/**
 * Shared chart styling for Recharts, matching the CareFront design system.
 * Consumed by the practice dashboard (M25+). Kept centralized so no chart
 * ever falls back to default Recharts styling (brief §48).
 */

export const chartPalette = {
  primary: "var(--accent)",
  primarySoft: "var(--accent-soft)",
  taupe: "#a8927b",
  champagne: "#d9c79e",
  info: "#4c6c7a",
  success: "#3f6b4a",
  warning: "#a97728",
  danger: "#b23b2e",
  muted: "#948c7e",
} as const;

/** Ordered palette for multi-series charts (bar/line comparisons). */
export const chartSeriesColors = [
  chartPalette.primary,
  chartPalette.taupe,
  chartPalette.info,
  chartPalette.champagne,
  chartPalette.muted,
] as const;

export const chartGrid = {
  stroke: "#e3dcce",
  strokeDasharray: "3 6",
};

export const chartAxis = {
  stroke: "#e3dcce",
  tick: { fill: "#948c7e", fontSize: 12, fontFamily: "var(--font-sans)" },
};

export const chartTooltip = {
  contentStyle: {
    background: "#fffdfa",
    border: "1px solid #e3dcce",
    borderRadius: 10,
    boxShadow: "0 4px 16px -4px rgb(35 32 27 / 0.10)",
    fontFamily: "var(--font-sans)",
    fontSize: 13,
    color: "#23201b",
  },
  labelStyle: { color: "#948c7e", fontSize: 12, marginBottom: 4 },
  cursor: { fill: "rgba(107, 122, 94, 0.06)" },
};
