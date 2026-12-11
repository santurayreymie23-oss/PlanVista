import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  href = "/",
  showSubtext = false,
  size = "md",
  className,
}: BrandLogoProps) {
  const dimensions = {
    sm: { box: "h-9 w-9", text: "text-lg" },
    md: { box: "h-11 w-11", text: "text-xl" },
    lg: { box: "h-14 w-14", text: "text-2xl" },
  }[size];

  const content = (
    <span className={cn("inline-flex items-center gap-3 group", className)}>
      <span
        className={cn(
          "relative overflow-hidden rounded-xl bg-ivory border border-sand/70 shrink-0",
          dimensions.box
        )}
      >
        <Image
          src="/images/planvista-logo.jpg"
          alt="PlanVista PV Monogram"
          fill
          sizes="56px"
          className="object-cover object-[50%_34%] scale-125 mix-blend-multiply"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif font-semibold tracking-[0.18em] text-obsidian uppercase",
            dimensions.text
          )}
        >
          PlanVista
        </span>
        {showSubtext ? (
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-slate uppercase">
            Event Planning Service
          </span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
      aria-label="PlanVista Home"
    >
      {content}
    </Link>
  );
}
