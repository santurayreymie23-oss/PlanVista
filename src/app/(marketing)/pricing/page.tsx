import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PricingGrid } from "@/components/marketing/pricing-section";
import { PRICING_FAQS } from "@/lib/data/pricing";

export const metadata: Metadata = {
  title: "Proposed Pricing",
  description:
    "Explore PlanVista’s proposed subscription tiers for individual event hosts and professional event planning studios.",
};

export default function PricingPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Proposed Subscription Pricing"
          title="Flexible Plans for Hosts & Planning Studios"
          description="Transparent proposed tiers designed for individuals planning personal celebrations and professional event planners managing multiple clients."
        />

        <div className="mt-10">
          <PricingGrid />
        </div>

        <p className="mt-8 text-center text-xs text-slate">
          Note: All paid tiers represent PlanVista’s proposed subscription structure
          during our platform rollout. Creating an account is currently free.
        </p>

        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-center font-serif text-3xl font-semibold text-obsidian">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 grid gap-4">
            {PRICING_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-sand bg-alabaster p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-obsidian">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
