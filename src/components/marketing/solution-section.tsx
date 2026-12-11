import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";

const SOLUTION_PILLARS = [
  "Visualize furniture, flowers, decorations, and lighting over your actual venue space",
  "Align professional planners, clients, and family members around one clear visual plan",
  "Reduce misunderstandings, save planning time, and avoid unnecessary expenses",
];

export function SolutionSection() {
  return (
    <section id="solution" className="py-20 sm:py-24 border-b border-sand/70">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sand bg-alabaster p-3 shadow-[0_14px_40px_rgba(20,20,20,0.05)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone">
                <Image
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
                  alt="Garden ceremony and floral arrangement representing PlanVista MirrorAR venue visualization"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start">
            <Badge variant="accent" className="mb-4">
              <Smartphone className="h-3.5 w-3.5" />
              Our Proposed Solution: MirrorAR
            </Badge>

            <h2 className="font-serif text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Introducing PlanVista &amp; the MirrorAR Concept
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
              PlanVista brings structure to event planning, centered around{" "}
              <strong className="font-semibold text-obsidian">MirrorAR</strong>—our
              proposed smartphone-based augmented reality visualization concept.
              MirrorAR is designed to let users preview furniture, flowers,
              decorations, and lighting directly over their real venue before
              anything is booked or installed.
            </p>

            <ul className="mt-6 space-y-3">
              {SOLUTION_PILLARS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-obsidian"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 rounded-2xl border border-sand bg-stone/45 p-3.5 text-xs leading-relaxed text-slate">
              <strong className="font-semibold text-obsidian">
                Development Note:
              </strong>{" "}
              MirrorAR mobile AR visualization is currently a proposed concept
              in development. You can already organize event setups and upload
              venue reference photos in the PlanVista web workspace.
            </p>

            <div className="mt-7">
              <Link
                href="/#features"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Explore Platform Features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
