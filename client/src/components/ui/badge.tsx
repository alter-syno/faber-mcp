import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-tight",
  {
    variants: {
      variant: {
        web: "bg-[var(--web-bg)] text-[var(--web-text)]",
        local: "bg-[var(--local-bg)] text-[var(--local-text)]",
        accent: "bg-[var(--accent-soft)] text-[var(--accent-text)]",
        outline: "border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
