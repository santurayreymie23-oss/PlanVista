import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PlanVista handles account information, venue uploads, and inquiries.",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
          Legal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-obsidian">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate">
          Last updated: December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you register for PlanVista or submit a contact inquiry, we
              collect the details you provide—such as your name, email address,
              planner/host role, and event setup notes or venue images you choose
              to upload to your workspace.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Your information is used strictly to operate your PlanVista
              account, store your event visualization projects, and respond to
              your inquiries. We do not sell personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              3. Data Security &amp; Storage
            </h2>
            <p className="mt-2">
              Authentication, database records, and venue photo uploads are
              managed with Supabase using row-level access controls so your
              projects remain private to your account.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
