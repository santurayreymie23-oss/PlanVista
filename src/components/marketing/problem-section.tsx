import { AlertCircle, Clock, Layers, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const PAIN_POINTS = [
  {
    icon: Layers,
    title: "The Visualization Gap",
    description:
      "Moodboards and scattered inspiration photos rarely show how tables, arches, florals, and lighting will actually look inside an empty venue.",
  },
  {
    icon: AlertCircle,
    title: "Client & Host Misalignment",
    description:
      "Event planners and clients often picture different outcomes from the same verbal description, causing avoidable confusion.",
  },
  {
    icon: Clock,
    title: "Time-Consuming Walkthroughs",
    description:
      "Explaining layout ideas repeatedly during site visits takes valuable hours for both planners and families.",
  },
  {
    icon: Wallet,
    title: "Unnecessary Setup Costs",
    description:
      "Confirming rentals or decorations that clash with room proportions or lighting leads to costly last-minute changes.",
  },
];

export function ProblemSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-stone/35 border-b border-sand/70"
    >
      <Container>
        <SectionHeader
          eyebrow="The Problem We Solve"
          title="Imagining an Empty Venue Shouldn’t Feel Like Guesswork"
          description="Both professional event planners and individuals planning personal celebrations struggle to picture how themes, layouts, furniture, and decorations will come together in the actual venue before event day."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="transition-transform duration-200 hover:-translate-y-0.5"
              >
                <CardHeader>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-stone text-obsidian">
                    <Icon className="h-5 w-5 text-bronze-dark" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription className="mt-1.5">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
