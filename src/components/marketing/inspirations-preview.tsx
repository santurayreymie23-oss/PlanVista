import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { EVENT_INSPIRATIONS } from "@/lib/data/inspirations";

export function InspirationsPreview() {
  return (
    <section id="gallery" className="py-20 sm:py-24 border-b border-sand/70">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            align="left"
            eyebrow="Sample Event Gallery"
            title="Event Setups Across Every Occasion"
            description="Preview sample wedding, birthday, debut, corporate, and garden event setups to inspire your venue planning."
          />
          <Link
            href="/inspirations"
            className={buttonClasses({ variant: "outline", size: "md", className: "shrink-0" })}
          >
            Explore Full Gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_INSPIRATIONS.map((item) => (
            <Link
              key={item.id}
              href={`/inspirations?highlight=${item.id}`}
              className="group overflow-hidden rounded-2xl border border-sand bg-alabaster transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="default">{item.category}</Badge>
                  <div className="flex items-center gap-1" aria-label="Color palette">
                    {item.palette.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-sand"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-obsidian">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate line-clamp-2">
                  {item.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
