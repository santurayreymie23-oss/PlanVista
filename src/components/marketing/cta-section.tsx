import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonClasses } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="rounded-3xl border border-sand bg-obsidian px-6 py-14 text-center text-ivory sm:px-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
            Start Planning With Clarity
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Ready to Bring Your Event Vision to Life?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Create your PlanVista account to organize your event setups, or
            reach out to our team to learn more about MirrorAR and upcoming
            features.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ivory px-7 text-sm font-semibold text-obsidian transition-colors hover:bg-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "outline",
                size: "lg",
                className: "border-ivory/30 text-ivory hover:bg-ivory/10",
              })}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
