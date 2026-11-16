import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium leading-none",
  {
    variants: {
      variant: {
        neutral: "bg-muted text-foreground",
        accent: "bg-accent-soft text-accent-soft-foreground",
        success: "bg-[color-mix(in_oklab,var(--success)_14%,white)] text-success",
        warning: "bg-[color-mix(in_oklab,var(--warning)_14%,white)] text-warning",
        danger: "bg-[color-mix(in_oklab,var(--danger)_14%,white)] text-danger",
        info: "bg-[color-mix(in_oklab,var(--info)_14%,white)] text-info",
        outline: "border border-border text-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
