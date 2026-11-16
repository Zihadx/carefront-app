import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * CareFront type scale.
 *
 * `Display` (Fraunces, serif) is reserved for major editorial headlines —
 * hero statements, section-defining moments. `Heading` (Plus Jakarta Sans)
 * covers UI/section headings, cards, dashboards. `Text` covers body copy,
 * form labels, and metrics. Not every heading should be enormous — reach
 * for the smaller sizes for most in-page structure (brief §09).
 */

const displayVariants = cva("font-display text-foreground", {
  variants: {
    size: {
      "2xl": "text-[2.75rem] leading-[1.08] sm:text-[3.5rem] sm:leading-[1.06] lg:text-[4.5rem] lg:leading-[1.03]",
      xl: "text-[2.25rem] leading-[1.1] sm:text-[2.75rem] lg:text-[3.5rem] lg:leading-[1.08]",
      lg: "text-[1.875rem] leading-[1.15] sm:text-[2.25rem] lg:text-[2.75rem]",
      md: "text-[1.625rem] leading-[1.2] sm:text-[1.875rem] lg:text-[2.25rem]",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
  },
  defaultVariants: { size: "lg", weight: "medium" },
});

export interface DisplayProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof displayVariants> {
  as?: "h1" | "h2" | "h3";
}

export function Display({ className, size, weight, as: Comp = "h2", ...props }: DisplayProps) {
  return <Comp className={cn(displayVariants({ size, weight, className }))} {...props} />;
}

const headingVariants = cva("font-sans font-semibold tracking-tight text-foreground", {
  variants: {
    size: {
      xl: "text-2xl leading-tight sm:text-[2rem]",
      lg: "text-xl leading-snug sm:text-2xl",
      md: "text-lg leading-snug",
      sm: "text-base leading-snug",
    },
  },
  defaultVariants: { size: "md" },
});

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function Heading({ className, size, as: Comp = "h2", ...props }: HeadingProps) {
  return <Comp className={cn(headingVariants({ size, className }))} {...props} />;
}

const textVariants = cva("font-sans", {
  variants: {
    size: {
      lg: "text-lg leading-relaxed",
      md: "text-[0.9375rem] leading-relaxed",
      sm: "text-sm leading-relaxed",
      xs: "text-xs leading-normal",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      accent: "text-accent",
      danger: "text-danger",
      success: "text-success",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
  },
  defaultVariants: { size: "md", tone: "default", weight: "normal" },
});

export interface TextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div";
}

export function Text({ className, size, tone, weight, as: Comp = "p", ...props }: TextProps) {
  return <Comp className={cn(textVariants({ size, tone, weight, className }))} {...props} />;
}
