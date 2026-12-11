import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Smartphone, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-sand/70 py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 flex flex-col items-start">
            <Badge variant="accent" className="mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Event Visualization &amp; Proposed MirrorAR
            </Badge>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-obsidian sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]">
              See Your Event Before It Happens.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              Bring your event ideas to life. Visualize venue layouts, customize
              decorations, and plan your ideal event setup before the actual day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#about"
                className={buttonClasses({ variant: "outline", size: "lg" })}
              >
                Explore PlanVista
              </Link>
              <Link
                href="/register"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-6 text-xs tracking-wide text-slate">
              Designed for{" "}
              <span className="font-medium text-obsidian">
                professional event planners
              </span>{" "}
              and{" "}
              <span className="font-medium text-obsidian">
                personal event hosts
              </span>
              .
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sand bg-alabaster p-3 shadow-[0_18px_50px_rgba(20,20,20,0.06)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80"
                  alt="High-quality event venue setup with floral runners and warm candlelight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-obsidian/10 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 rounded-2xl border border-ivory/25 bg-ivory/92 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-ivory">
                      <Smartphone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze-dark">
                        MirrorAR Proposed Concept
                      </p>
                      <p className="text-sm font-medium text-obsidian">
                        Preview furniture, florals &amp; lighting in your venue
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/#solution"
                    className="text-xs font-semibold text-obsidian underline underline-offset-4 hover:text-bronze-dark shrink-0"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
