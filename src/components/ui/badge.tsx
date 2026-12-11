import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "outline";

const badgeVariants: Record<BadgeVariant, string> = {
  default: "bg-stone text-obsidian border border-transparent",
  accent: "bg-bronze/15 text-bronze-dark border border-bronze/30",
  outline: "bg-transparent text-slate border border-sand",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
