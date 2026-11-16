import * as React from "react";

import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `standard` (1280px) for most content; `wide` (1440px) for full-bleed editorial sections. */
  width?: "standard" | "wide" | "narrow";
  as?: React.ElementType;
}

/**
 * Horizontal measure control. Use `narrow` for reading-length text blocks
 * (articles, FAQs), `standard` for most page sections, `wide` for
 * full-bleed editorial compositions (brief §10).
 */
function Container({ className, width = "standard", as: Comp = "div", ...props }: ContainerProps) {
  return (
    <Comp
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-10",
        width === "standard" && "max-w-[var(--container-max)]",
        width === "wide" && "max-w-[var(--container-wide)]",
        width === "narrow" && "max-w-[65ch] px-6",
        className
      )}
      {...props}
    />
  );
}

export { Container };
