import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/data/pricing";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingGrid() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-3">
      {PRICING_TIERS.map((tier) => {
        return (
          <div
            key={tier.id}
            className={cn(
              "flex flex-col justify-between rounded-3xl border p-8 transition-shadow",
              tier.highlighted
                ? "border-obsidian bg-obsidian text-ivory shadow-[0_20px_50px_rgba(20,20,20,0.12)]"
                : "border-sand bg-alabaster text-obsidian"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2 min-h-[26px]">
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-[0.14em]",
                    tier.highlighted ? "text-bronze" : "text-bronze-dark"
                  )}
                >
                  {tier.audience}
                </span>
                {tier.badge ? (
                  <Badge
                    variant="accent"
                    className={
                      tier.highlighted
                        ? "bg-bronze/25 text-ivory border-bronze/50"
                        : undefined
                    }
                  >
                    {tier.badge}
                  </Badge>
                ) : null}
              </div>

              <h2 className="mt-3 font-serif text-2xl font-semibold">
                {tier.name}
              </h2>
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed",
                  tier.highlighted ? "text-ivory/80" : "text-slate"
                )}
              >
                {tier.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5 border-b pb-6 border-current/15">
                <span className="font-serif text-4xl font-semibold">
                  ₱{tier.monthlyPrice}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    tier.highlighted ? "text-ivory/75" : "text-slate"
                  )}
                >
                  {tier.monthlyPrice === 0 ? "/ free" : "/ month (proposed)"}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-snug"
                  >
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        tier.highlighted ? "text-bronze" : "text-bronze-dark"
                      )}
                    />
                    <span
                      className={
                        tier.highlighted ? "text-ivory/90" : "text-obsidian"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <Link
                href={tier.ctaHref}
                className={
                  tier.highlighted
                    ? "inline-flex h-11 w-full items-center justify-center rounded-full bg-ivory px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
                    : buttonClasses({
                        variant: "outline",
                        size: "md",
                        className: "w-full",
                      })
                }
              >
                {tier.ctaLabel}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
