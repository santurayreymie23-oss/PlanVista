import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";

const PROPOSED_HIGHLIGHTS = [
  "Access to the PlanVista event planning workspace",
  "Venue photo uploads & structured setup notes",
  "Full curated Inspiration Gallery across 5 event styles",
  "Priority invitation to MirrorAR mobile visualization previews",
];

export function PricingPreview() {
  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-stone/35 border-b border-sand/70"
    >
      <Container>
        <SectionHeader
          eyebrow="Proposed Subscription Plan"
          title="Simple, Accessible Pricing for Every Event"
          description="PlanVista proposes an affordable ₱99 monthly subscription designed for both professional planners and individuals planning personal celebrations."
        />

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-obsidian bg-alabaster p-8 sm:p-10 shadow-[0_18px_45px_rgba(20,20,20,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="accent">Proposed Plan — Subject to Confirmation</Badge>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-obsidian">
                PlanVista Monthly Access
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-5xl font-semibold text-obsidian">
                  ₱99
                </span>
                <span className="text-sm text-slate">/ month</span>
              </div>
              <p className="text-xs text-slate">Proposed introductory rate</p>
            </div>
          </div>

          <ul className="mt-7 grid gap-3 border-t border-sand pt-6 sm:grid-cols-2">
            {PROPOSED_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-obsidian"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sand pt-6">
            <p className="text-xs text-slate max-w-xs">
              Marked as a proposed plan until officially confirmed. Creating an
              account today is free.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing"
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                View Full Pricing
              </Link>
              <Link
                href="/register?plan=proposed-99"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
