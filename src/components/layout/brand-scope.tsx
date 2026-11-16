import type { CSSProperties } from "react";

import type { BrandOverride } from "@/types/practice";

export interface BrandScopeProps {
  brandOverride?: BrandOverride;
  className?: string;
  children: React.ReactNode;
}

/**
 * Scopes the accent token pair to a practice's brand override, if it has
 * one — every other design-system token (background, surface, border,
 * status colors...) is untouched (brief §08: "Allow each practice to
 * override brand accents without breaking the global design system").
 * Components never need to know whether an override is active; they just
 * keep reading `bg-accent` / `text-accent`.
 */
export function BrandScope({ brandOverride, className, children }: BrandScopeProps) {
  const style: CSSProperties | undefined = brandOverride
    ? ({
        "--accent": brandOverride.accent,
        "--accent-foreground": brandOverride.accentForeground,
        "--accent-soft": brandOverride.accentSoft,
        "--accent-soft-foreground": brandOverride.accentSoftForeground,
      } as CSSProperties)
    : undefined;

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
}
