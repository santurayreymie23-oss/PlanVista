import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of the PlanVista website and event planning application.",
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
          Legal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-obsidian">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-slate">
          Last updated: December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              1. Platform Scope
            </h2>
            <p className="mt-2">
              PlanVista provides an online workspace for organizing event
              themes, venue reference photos, and setup plans. Proposed
              subscription tiers and upcoming MirrorAR mobile features are
              subject to refinement as development progresses.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              2. Account Responsibilities
            </h2>
            <p className="mt-2">
              You are responsible for maintaining the confidentiality of your
              login credentials and for ensuring you have permission to upload
              any venue photographs or materials stored in your workspace.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              3. Contact
            </h2>
            <p className="mt-2">
              If you have questions about these terms, please reach out through
              our Contact page.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
