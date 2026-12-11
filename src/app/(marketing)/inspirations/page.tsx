import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { InspirationsGallery } from "@/components/marketing/inspirations-gallery";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "Event Design Inspirations",
  description:
    "Explore curated event themes, furniture layouts, floral arrangements, and lighting examples for weddings, corporate events, and personal milestones.",
};

export default async function InspirationsPage({
  searchParams,
}: {
  searchParams: Promise<{ highlight?: string }>;
}) {
  const { highlight } = await searchParams;

  return (
    <>
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Curated Examples"
            title="Event Design Inspirations"
            description="Browse structured event setup examples—complete with color palettes, furniture pairings, floral direction, and lighting notes."
          />

          <div className="mt-10">
            <InspirationsGallery initialHighlight={highlight} />
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
