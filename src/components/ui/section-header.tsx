import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-2xl text-center items-center" : "max-w-2xl text-left items-start",
        className
      )}
    >
      {eyebrow ? <Badge variant="accent">{eyebrow}</Badge> : null}
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-slate sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
