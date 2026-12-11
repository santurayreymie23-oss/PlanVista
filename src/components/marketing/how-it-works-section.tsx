import { Briefcase, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const STEPS = [
  {
    step: "01",
    title: "Capture Your Venue",
    description:
      "Start an event project and upload photos or key details of your actual venue space.",
  },
  {
    step: "02",
    title: "Choose Theme & Elements",
    description:
      "Select preferred color palettes, furniture layouts, floral direction, and lighting mood.",
  },
  {
    step: "03",
    title: "Visualize with MirrorAR",
    description:
      "Preview how setup elements come together in context—designed to replace guesswork with visual clarity.",
  },
  {
    step: "04",
    title: "Align & Execute",
    description:
      "Finalize decisions with clients, family, and vendors before a single rental or flower order is placed.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-stone/35 border-b border-sand/70">
      <Container>
        <SectionHeader
          eyebrow="How PlanVista Works"
          title="From Empty Room to Confident Approval"
          description="A clear four-step workflow designed for both seasoned event professionals and individuals planning personal celebrations."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-sand bg-alabaster p-6"
            >
              <span className="font-serif text-3xl font-semibold text-bronze">
                {item.step}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="mb-2 flex items-center gap-2.5 text-bronze-dark">
                <Briefcase className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Primary Audience
                </span>
              </div>
              <CardTitle>For Professional Event Planners</CardTitle>
              <CardDescription>
                Present cohesive venue concepts to clients, reduce back-and-forth
                revisions, and keep multiple event setups organized in one workspace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-obsidian font-medium">
                Ideal for wedding planners, corporate producers, and styling studios.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex items-center gap-2.5 text-bronze-dark">
                <HeartHandshake className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Secondary Audience
                </span>
              </div>
              <CardTitle>For Personal &amp; Family Events (18–35)</CardTitle>
              <CardDescription>
                Planning a wedding, milestone birthday, or intimate gathering?
                Visualize your ideas clearly before committing your budget.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-obsidian font-medium">
                No design background required—explore curated styles and plan step by step.
              </p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
