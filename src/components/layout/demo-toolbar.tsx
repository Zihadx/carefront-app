import { PracticeSwitcher } from "@/components/navigation/practice-switcher";

/**
 * Demo-only tooling, not a production feature. A real single-tenant
 * CareFront deployment serves exactly one practice and would not ship
 * this bar — it exists here so a reviewer can see the same header,
 * footer, and pages adapt across specialties without leaving the site.
 * Kept visually distinct (thin, dark, small type) from the brand chrome
 * below it.
 */
export function DemoToolbar() {
  return (
    <div data-surface="dark" className="flex items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
      <span className="text-muted-foreground">
        Portfolio demo — not part of the CareFront product
      </span>
      <div className="flex items-center gap-2">
        <span className="hidden text-muted-foreground sm:inline">Viewing:</span>
        <PracticeSwitcher />
      </div>
    </div>
  );
}
